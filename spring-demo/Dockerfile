
FROM maven:3.8.3-openjdk-17 AS build


WORKDIR /spring-demo


COPY pom.xml .


RUN mvn dependency:go-offline -B


COPY . .


RUN mvn clean package -DskipTests


FROM openjdk:17-jdk-slim


WORKDIR /app


COPY --from=build /spring-demo/target/*.jar /app/app.jar


EXPOSE 8080


ENTRYPOINT ["java", "-jar", "/app/app.jar"]