export const userList = [
  {
    username: 'betauser',
    password: 'betauser',
    company: 'acme global',
    beta_access: true
  },
  {
    username: 'normaluser',
    password: 'normaluser',
    company: 'generic co',
    beta_access: false
  }
]

export const betaAccess = () => {
  if (localStorage.getItem('user') === null) {
    return false
  } else {
    const localUser = userList.find((user) => {
      return user.username === localStorage.getItem('user')
    })
    return localUser ? localUser.beta_access : false
  }
}

export const isLoggedIn = () => {
  return localStorage.getItem('user') !== null
}

export const getCompany = () => {
  if (localStorage.getItem('user') === null) {
    return false
  } else {
    const localUser = userList.find((user) => {
      return user.username === localStorage.getItem('user')
    })
    return localUser ? localUser.company : false
  }
}
