FROM eclipse-temurin:25-jdk

RUN apt-get update \
    && apt-get install -y curl

WORKDIR /app

COPY . .

RUN chmod +x gradlew

EXPOSE 8080

CMD ["./gradlew", "bootRun", "--no-daemon"]
