module.exports = {
  purge: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class', // or 'media' or 'class'
  importan: true,
  theme: {
    zIndex: {
      '0': 0,
      '10': 10,
      '20': 20,
      '30': 30,
      '40': 40,
      '50': 50,
      '25': 25,
      '50': 50,
      '75': 75,
      '100': 100,
    },
    fontFamily: {
      'nunito': ['Helvetica'],
    },
    backgroundColor: theme => ({
      ...theme('colors'),
      'bluelogin': '#428b91',
      'blueloginbutton': '#00637B',
      'colorcard1': '#0036a4',
      'colorcard2': '#8a3035',
      'colorcardactivate1': '#ff6428',
      'colorbottom1': '#285ecc',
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
      'pantone-325': '#00778b',
      'pantone-3145': '#64ccc9',
      'pantone-124': '#eaaa00',
      'pantone-1725': '#d22630',
      'pantone-cool-gray-10': '#4d4d4d',
      //'dark-option-general': '#191C24',
      'dark-option-general': '#161C24',
      'menu-light': '#031926',
      'menu-dark': '#3066BE',
      'button-option': '#59C3C3',

    }),
    textColor: {
      'colorfont': '#0f6b82',
      'yellow-inco': '#eaa200',
      'pantone-325': '#00778b',
      'pantone-3145': '#64ccc9',
      'pantone-124': '#eaaa00',
      'pantone-1725': '#d22630',
      'pantone-cool-gray-10': '#4d4d4d',
      'dark-text': '#919EAB',
    },
    extend: {
      spacing: {
        '440': '440px',
        '540': '540px',
        '924':'924px',
        '384':'384px'
      },
      maxHeight: {
        '0': '0',
        '1/4': '25%',
        '1/2': '50%',
        '3/4': '75%',
        '5/6': '83.3%',
        '1/12': '8.3%',
        '2/12': '16.6%',
        '3/12': '24.9%',
        '4/12': '33.2%',
        '5/12': '41.5%',
        '6/12': '49.8%',
        '7/12': '58.3%',
        '8/12': '66.6%',
        '9/12': '74.9%',
        '10/12': '83.1%',
        '11/12': '91.3%',
        '12/12': '100%',
      },
      maxWidth: {
        '0': '0',
        '1/4': '25%',
        '1/2': '50%',
        '3/4': '75%',
        '5/6': '83.3%',
        '1/12': '8.3%',
        '2/12': '16.6%',
        '3/12': '24.9%',
        '4/12': '33.2%',
        '5/12': '41.5%',
        '6/12': '49.8%',
        '7/12': '58.3%',
        '8/12': '66.6%',
        '9/12': '74.9%',
        '10/12': '83.1%',
        '11/12': '91.3%',
        '12/12': '100%',
      },
      textColor: theme => ({
        ...theme('colors'),
        'mainfontcolor': '#000e7c',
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
  variants: {
    opacity: ({ after }) => after(['disabled']),
    extend: {
      zIndex: ['hover', 'active'],
      ringWidth: ['hover', 'active'],
      ringColor: ['hover', 'active'],
      visibility: ['hover', 'focus', 'group-hover'],
      borderColor: ['hover', 'focus', 'active'],
      backgroundColor: ['checked']
    },
    plugins: [
      require('@tailwindcss/forms')({
        strategy: 'class'
      }),
    ],
  }
}