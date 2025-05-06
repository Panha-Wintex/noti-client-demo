interface Notification {
  title: string;
  message?: string;
}

export const errorNotification = ({title, message}: Notification) => {
  return ElNotification({
    title: title,
    message: message,
    type: "error",
  });
} 

export const successNotification = ({title, message}: Notification) => {
  return ElNotification({
    title: title,
    message: message,
    type: "success",
  });
}

export const warningNotification = ({title, message}: Notification) => {
  return ElNotification({
    title: title,
    message: message,
    type: "warning",
  });
}
