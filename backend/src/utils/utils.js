export function response(data, status = true, message = "success") {
  return { status, message, data };
}
