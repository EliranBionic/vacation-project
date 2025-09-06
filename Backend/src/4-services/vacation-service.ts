import { OkPacketParams } from "mysql2";
import { dal } from "../2-utils/dal";
import { VacationModel } from "../3-models/vacation-model";
import { ClientError } from "../3-models/client-error";
import { StatusCode } from "../3-models/enums";
import { fileSaver } from "uploaded-file-saver";
import { appConfig } from "../2-utils/app-config";

class VacationService {
  // get all vacations:
  public async getAllVacations(): Promise<VacationModel[]> {
    const sql =
      "select id, destination, description, fromDate, toDate, price, concat(?,imageName) as imageUrl from vacations";
    const values = [appConfig.imagesUrl];

    // Execute SQL:
    const vacations = (await dal.execute(sql, values)) as VacationModel[];
    return vacations;
  }

  // Get one vacation:
  public async getOneVacation(id: number): Promise<VacationModel> {
    const sql =
      "select id, destination, description, fromDate, toDate, price, concat(?,imageName) as imageUrl from vacations where id = ?";
    const values = [appConfig.imagesUrl, id];

    const vacations = (await dal.execute(sql, values)) as VacationModel[];
    const vacation = vacations[0];

    return vacation;
  }

  // Add vacation:
  public async addVacation(vacation: VacationModel): Promise<VacationModel> {
    // Joi Validation:
    vacation.validate();
    // Save image to disk if we have an image
    const imageName = vacation.image
      ? await fileSaver.add(vacation.image)
      : null;

    // Create SQL:
    const sql =
      "insert into vacations (destination, description, fromDate, toDate, price, imageName) values (?, ?, ?, ?, ?, ?)";
    const values = [
      vacation.destination,
      vacation.description,
      vacation.fromDate,
      vacation.toDate,
      vacation.price,
      imageName,
    ];
    // Execute SQL:
    const info = (await dal.execute(sql, values)) as OkPacketParams;

    // Take saved vacation from DB:
    const dbVacation = await this.getOneVacation(info.insertId);
    // Return saved vacation:
    return dbVacation;
  }

  // Update vacation:
  public async updateVacation(vacation: VacationModel): Promise<VacationModel> {
    //     // Joi Validation:
    vacation.validate();

    // Update image if a new image exists:
    const oldImageName = await this.getImageName(vacation.id);
    const newImageName = vacation.image
      ? await fileSaver.update(oldImageName, vacation.image)
      : oldImageName;

    // Create SQL:
    const sql =
      "update vacations set destination = ?, description = ?, fromDate = ?, toDate = ?, price = ?, imageName = ? where id = ?";
    const values = [
      vacation.destination,
      vacation.description,
      vacation.fromDate,
      vacation.toDate,
      vacation.price,
      newImageName,
      vacation.id,
    ];

    // // Execute SQL:
    const info = (await dal.execute(sql, values)) as OkPacketParams;

    // // Check if the vacation was updated:
    if (info.affectedRows === 0)
      throw new ClientError(StatusCode.NotFound, `id ${vacation.id} not found`);

    // // Take saved vacation from DB:
    const dbVacation = await this.getOneVacation(vacation.id);

    // // Return saved vacation:
    return dbVacation;
  }

  // Delete vacation:
  public async deleteVacation(id: number): Promise<void> {
    //     // Get old image name:
    const oldFileName = await this.getImageName(id);

    //     // Create SQL:
    const sql = "delete from vacations where id = ?";
    const values = [id];

    //     // Execute SQL:
    const info = (await dal.execute(sql, values)) as OkPacketParams;

    //     // Check if the vacation was deleted:
    if (info.affectedRows === 0)
      throw new ClientError(StatusCode.NotFound, `id ${id} not found`);

    //     // Delete image from disk:
    await fileSaver.delete(oldFileName);
  }

  // Get current image name by id:
  private async getImageName(id: number): Promise<string> {
    const sql = "select imageName from vacations where id = ?";
    const values = [id];
    const vacations = await dal.execute(sql, values);
    const vacation = vacations[0];
    if (!vacation) return null;
    return vacation.imageName;
  }
  // // Like vacation:
  public async likeVacation(vacationId: number, userId: number): Promise<void> {
    const sqlCheck = "SELECT * FROM likes where vacationId = ? and userId = ?";
    const values = [vacationId, userId];
    const exist = await dal.execute(sqlCheck, values);

    if ((exist as any[]).length > 0) return;

    const sql = "insert into likes (vacationId, userId) values (?, ?)";
    await dal.execute(sql, values);
  }

  // Unlike vacation:
  public async unlikeVacation(
    vacationId: number,
    userId: number
  ): Promise<void> {
    const sql = "delete from likes where vacationId = ? and userId = ?";
    const values = [vacationId, userId];
    await dal.execute(sql, values);
  }

  // Get vacation likes count:
  public async getVacationLikesCount(vacationId: number): Promise<number> {
    const sql = "select count(*) as count from likes where vacationId = ?";
    const values = [vacationId];
    const result = (await dal.execute(sql, values)) as { count: number }[];
    return result[0].count;
  }

  public async getVacations(userId: number) {
    const sql = `SELECT 
    v.id, 
    v.destination, 
    v.description, 
    v.fromDate, 
    v.toDate, 
    v.price, 
    CONCAT(?, v.imageName) AS imageUrl,
    EXISTS (
        SELECT 1 
        FROM likes 
        WHERE vacationId = v.id AND userId = ?
    ) AS isLiking,
    COUNT(l.userId) AS likeCount
FROM vacations AS v
LEFT JOIN likes AS l ON v.id = l.vacationId
GROUP BY v.id
ORDER BY v.fromDate;

 `;

    const values = [appConfig.imagesUrl, userId];
    const vacations = (await dal.execute(sql, values)) as VacationModel[];
    return vacations;
  }

  // Get vacation statistics for admin (likes count per vacation)
  public async getVacationStats(): Promise<VacationModel[]> {
    const sql = `SELECT 
    v.id, 
    v.destination, 
    v.description, 
    v.fromDate, 
    v.toDate, 
    v.price, 
    CONCAT(?, v.imageName) AS imageUrl,
    COUNT(l.userId) AS likeCount
FROM vacations AS v
LEFT JOIN likes AS l ON v.id = l.vacationId
GROUP BY v.id
ORDER BY v.destination;`;

    const values = [appConfig.imagesUrl];
    const vacations = (await dal.execute(sql, values)) as VacationModel[];
    return vacations;
  }

}

export const vacationService = new VacationService();
