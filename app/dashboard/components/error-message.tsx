export const ErrorMessage = ({ message }: { message: string }) => (
  <div
    className="flex items-center justify-center h-64 p-4
                 bg-red-50 border border-red-200 rounded-lg text-red-700"
  >
    <p>Error: {message}</p>
  </div>
);
