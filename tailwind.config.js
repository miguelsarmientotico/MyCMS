module.exports = {
  purge: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  darkMode: false, // or 'media' or 'class'
  theme: {
    fontFamily: {
      'nunito': ['Helvetica'],
    },
    backgroundColor: theme => ({
      ...theme('colors'),
      'bluelogin': '#428b91',
      'blueloginbutton': '#00637B',
      'colorcard1': '#0036a4',
      'colorcard2': '#8a3035',
      'colorcardactivate1': '#ff5014',
      'colorbottom1': '#0f6b82',
      'colorbottom2': '#3268d6',
      'coloroff': '#f4f4f5',
      'var1-pantone-inco': '#8ccccd',
      'var2-pantone-inco': '#00758c',
      'colortop': '#303030',
      'bgmaincolor': '#0f6b82',
      'hover-skyblue': '#eef9fe',
      'gray-inco': '#5a5c61',
      'yellow-inco': '#eaa200',
      'onColor': '#a0c1d1',
      'important-var2': '#00758c !important',

    }),
    scale: {
      '102': '1.02',
    },
    textColor: {
      'colorfont': '#0f6b82',
      'yellow-inco': '#eaa200',
    },
    extend: {
      textColor: theme => ({
        ...theme('colors'),
        'mainfontcolor': '#0f6b82',
        'greenINCO': '#53c2be'
      }),
      borderColor: theme => ({
        ...theme('colors'),
        'bordermaincolor': '#0f6b82',
        'var1-pantone-inco': '#8ccccd',
        'var2-pantone-inco': '#00758c',
        'yellow-inco': '#eaa200',
        'greenINCO': '#53c2be'
      }),
      backgroundImage: theme => ({
        'fondo-login': "url('public/img/login/minaLogin.jpg')",
        'login-pattern': "linear-gradient(to top, rgba(67, 124, 144, 0.9), rgba(190, 227, 219, 0.7))",
        'fondo-main': "url('../public/img/login/minaLogin.jpg')",
      }),
      spacing: {
        '': '',
      },
      "colors": {
        "ant-blue": {
          "50": "#3268d6",
          "100": "#285ecc",
          "200": "#1e54c2",
          "300": "#144ab8",
          "400": "#0a40ae",
          "500": "#0036a4",
          "600": "#002c9a",
          "700": "#002290",
          "800": "#001886",
          "900": "#000e7c"
        },
        "ant-orange": {
          "50": "#ff6e32",
          "100": "#ff6428",
          "200": "#ff5a1e",
          "300": "#ff5014",
          "400": "#ff460a",
          "500": "#ff3c00",
          "600": "#f53200",
          "700": "#eb2800",
          "800": "#e11e00",
          "900": "#d71400"
        },
        "ant-yellow": {
          "50": "#ffff32",
          "100": "#fffb28",
          "200": "#fdf11e",
          "300": "#f3e714",
          "400": "#e9dd0a",
          "500": "#dfd300",
          "600": "#d5c900",
          "700": "#cbbf00",
          "800": "#c1b500",
          "900": "#b7ab00"
        }
      }
    },
  },
  backgroundColor: theme => ({
    ...theme('colors'),
    'bluelogin': '#428b91',
    'blueloginbutton': '#00637B',
    'colorcard1': '#5cc3c0',
    'colorcard2': '#8a3035',
    'colorcardactivate1': '#eb9806',
    'colorbottom1': '#0f6b82',
    'colorbottom2': '#b7e0de',
    'coloroff': '#f4f4f5',
    'var1-pantone-inco': '#8ccccd',
    'var2-pantone-inco': '#00758c',
    'colortop': '#303030',
    'bgmaincolor': '#0f6b82',
    'hover-skyblue': '#eef9fe',
    'gray-inco': '#5a5c61',
    'yellow-inco': '#eaa200',
    'onColor': '#a0c1d1',
    'important-var2': '#00758c !important'
  }),
  textColor: {
    'colorfont': '#0f6b82',
  },
  extend: {
    zIndex: {
      '100': 100,
    },
    textColor: theme => ({
      ...theme('colors'),
      'mainfontcolor': '#0f6b82',
      'greenINCO': '#53c2be'
    }),
    borderColor: theme => ({
      ...theme('colors'),
      'bordermaincolor': '#0f6b82',
      'var1-pantone-inco': '#8ccccd',
      'var2-pantone-inco': '#00758c',
      'yellow-inco': '#eaa200',
      'greenINCO': '#53c2be'
    }),
    backgroundImage: theme => ({
      'fondo-login': "url('/banner/banner-3.jpg')",
      'login-pattern': "linear-gradient(to top, rgba(67, 124, 144, 0.9), rgba(190, 227, 219, 0.7))",
      'fondo-main': "url('../public/fondo.png')",
    }),
    boxShadow: theme => ({
      'navbtn': ' 0 0 6px 2px rgba(92, 195, 192)',
      'navbtn-focus': ' 0 0 6px 7px rgba(92, 195, 192)',
      'side-level-link': ' 0 0 6px 2px rgba(92, 195, 192)',
      'side-folder-link': ' 0 0 6px 2px white',
      'docleft': '-15px 0px 15px 0px rgba(131,131,131)',
      'docbot': '0px 15px 15px 0px rgba(131,131,131)',
      'doc': '-35px 35px 50px rgba(0,0,0,1)'
    }),
  },
  variants: {
    opacity: ({ after }) => after(['disabled']),
    extend: {
      zIndex: ['hover', 'active'],
      ringWidth: ['hover', 'active'],
      ringColor: ['hover', 'active'],
      visibility: ['hover', 'focus', 'group-hover'],
      backgroundColor: ['checked']
    },
    plugins: [
      require('@tailwindcss/forms')({
        strategy: 'class'
      }),
    ],
  }
} 
