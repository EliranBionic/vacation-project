export class LikeModel {
    public userId: number;
    public vacationId: number;

    public constructor(like: LikeModel) {
        this.userId = like.userId;
        this.vacationId = like.vacationId;
    }
}