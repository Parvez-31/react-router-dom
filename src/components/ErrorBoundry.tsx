import { isRouteErrorResponse, useRouteError } from "react-router-dom";

const ErrorBoundry = () => {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return <h1>{error.statusText}</h1>;
  }

  if (error instanceof Error) {
    return <h1>Error: {error.message}</h1>;
  }

  return <h1>Unknown Error</h1>;
};

export default ErrorBoundry;
