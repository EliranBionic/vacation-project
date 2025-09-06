#inherit current image from MySql version 9 image:
FROM mysql:9
# copy vacation-project.sql into speical folder which will run this script when the container starts:
COPY ./vacation-project.sql /docker-entrypoint-initdb.d