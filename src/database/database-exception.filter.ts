import { ArgumentsHost, Catch, HttpException } from "@nestjs/common";
import { BaseExceptionFilter } from "@nestjs/core";

@Catch()
export class DatabaseExceptionFilter extends BaseExceptionFilter {
  private isConnectionError(exception: unknown): boolean {
    if (!(exception instanceof Error)) {
      return false;
    }

    const connectionCodes = ["ECONNREFUSED", "ECONNRESET"];

    if (
      "code" in exception &&
      typeof exception.code === "string" &&
      connectionCodes.includes(exception.code)
    ) {
      return true;
    }

    const cause = exception.cause;

    return (
      cause instanceof Error &&
      "code" in cause &&
      typeof cause.code === "string" &&
      connectionCodes.includes(cause.code)
    );
  }

  catch(exception: unknown, host: ArgumentsHost) {
    if (this.isConnectionError(exception)) {
      const response = {
        statusCode: 503,
        message: "Database unavailable",
      };

      super.catch(new HttpException(response, 503), host);
      return;
    }

    super.catch(exception, host);
  }
}
