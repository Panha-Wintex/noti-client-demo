export const cacheBustedUrl = (url: string) => {
  if (!url) return '/images/user.png';
  return `${url}?t=${new Date().getTime()}`; // Forces refresh
};