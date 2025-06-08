import { Container } from "inversify";
import { UserService } from "./services/UserService";
import { UserController } from "./controllers/UserController";
import { AuthController } from "./controllers/AuthController";
import { AuthService } from "./services/AuthService";
import { EmailService } from "./services/EmailService";

// Create the container
const container = new Container();

// Bind services
container.bind<UserService>(UserService).toSelf().inSingletonScope();
container.bind<AuthService>(AuthService).toSelf().inSingletonScope();
container.bind<EmailService>(EmailService).toSelf().inSingletonScope();

// Bind controllers
container.bind<UserController>(UserController).toSelf().inSingletonScope();
container.bind<AuthController>(AuthController).toSelf().inSingletonScope();

export { container };
