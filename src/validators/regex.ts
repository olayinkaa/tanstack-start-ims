export const phoneRegExp =
  /^(\+?\d{0,4})?\s?-?\s?(\(?\d{3}\)?)\s?-?\s?(\(?\d{3}\)?)\s?-?\s?(\(?\d{4}\)?)?$/
// export const passwordRegExp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

export const passwordRegExp =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\=\\\`\/\(\)\+\}\{\>\<\,\.\~\_\-\?\:\;\"\'\]\[\|!@#\$%\^&\*])(?=.{12,})/

export const numberBetweenZeroHundred = /^[0-9]$|^[1-9][0-9]$|^(100)$/

export const websiteRegex =
  /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[a-zA-Z0-9-._~:/?#[\]@!$&'()*+,;=]*)?$/

export const exactlyFourDigits = /^\d{4}$/
export const exactlySixDigits = /^\d{6}$/

export const specialCharRegExp = /.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?].*/
