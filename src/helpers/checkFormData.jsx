export function validateFormData({initFormData, formData}) {
  let tempFormData = {}
  Object.keys(formData).forEach(key => {
    if (formData[key] !== initFormData[key]) {
      tempFormData[key] = formData[key]
    }
  })
  return tempFormData
}
