
export const getNormalizedPath = (path: string) => {
  const runtimeConfig = useRuntimeConfig()

  // get prefixes ['km', 'en', ...] based on i18n locale config in Nuxt config
  const supportedLocales = Object.keys(runtimeConfig.public.i18n.locales); 
  
  // get the language prefix
  const localePrefix = path.split('/')[1] 
  
  //if lang prefix found, exclude it and return just path ('/km/path' -> '/path')
  const normalizedPath = supportedLocales.includes(localePrefix)
    ? '/'.concat(path.split('/').slice(2).join('/'))
    : path;

  return normalizedPath
}