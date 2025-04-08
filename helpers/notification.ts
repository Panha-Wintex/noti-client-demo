interface Notification {
  title: string;
  message?: string;
}

export const ErrorNotification = ({title, message}: Notification) => {
  return ElNotification({
    title: title,
    message: message,
    type: "error",
  });
} 

export const SuccessNotification = ({title, message}: Notification) => {
  return ElNotification({
    title: title,
    message: message,
    type: "success",
  });
}