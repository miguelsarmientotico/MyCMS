export const UpdateTheme = () => {
  console.log('UpdateTheme', localStorage.theme);
  //localStorage.theme==='dark'?localStorage.setItem('theme','dark'):localStorage.setItem('theme','ligth');
  if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}
