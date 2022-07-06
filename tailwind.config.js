module.exports = {
  purge: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class', // or 'media' or 'class'
  theme: {
    borderWidth: {
      DEFAULT: '1px',
      '0': '0',
      '2': '2px',
      '3': '3px',
      '4': '4px',
      '6': '6px',
      '7': '7px',
      '8': '8px',
    },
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
      '1000': 1000,
      '1100': 1100,
      '1200': 1200,
      '3000': 3000,
    },
    fontFamily: {
      'nunito': ['Helvetica'],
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
    scale: {
      '102': '1.02',
    },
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
      width: {
        'w50': '50vw',
        'w60': '60vw',
        'w70': '70vw',
        'w80': '80vw',
        'w90': '90vw'
      },
      height: {
        '150': '35rem'
      },
      minHeight: {
        '150': '35rem'
      },
      spacing: {
        '440': '440px',
        '540': '540px',
        '924': '924px',
        '384': '384px',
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
        'nav-h': '78px',
      },
      inset: {
        "1/6": '17%'
      },
      colors: {
        folder: {
          'document': '#95a5a6',
          'video': '#666666',
          'equipo': '#3498db',
          'planta': '#1abc9c',
          'pfd': '#e74c3c',
          'pids': '#9b59b6'
        },
        navbar: {
          'pantone-325': '#00778b',
          'pantone-3145': '#64ccc9',
          'pantone-124': '#eaaa00',
          'pantone-1725': '#d22630',
          'pantone-cool-gray-10': '#4d4d4d',
          'dark-text': '#919EAB',
        }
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
      'mainfontcolor': '#0f6b82'
    }),
    borderColor: theme => ({
      ...theme('colors'),
      'bordermaincolor': '#0f6b82',
      'var1-pantone-inco': '#8ccccd',
      'var2-pantone-inco': '#00758c',
      'yellow-inco': '#eaa200'
    }),
    backgroundImage: theme => ({
      'fondo-login': "url('../public/img/login/minaLogin.jpg')",
      'login-pattern': "linear-gradient(to top, rgba(67, 124, 144, 0.9), rgba(190, 227, 219, 0.7))",
      'fondo-main': "url('../public/fondo.png')",
    }),
    boxShadow: theme => ({
      'navbtn': ' 0 0 6px 2px rgba(92, 195, 192)',
      'navbtn-focus': ' 0 0 6px 7px rgba(92, 195, 192)',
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
