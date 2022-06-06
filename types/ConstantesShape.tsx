// Dibujar Shape
export const COLOR_DRAW_SHAPE = "black";

export const TYPE_INFORMATION_SHAPE = 1;
export const TYPE_VOID_SHAPE = 3;

export const PAGE_SIZE = 20;
export const HTML_EDITOR_INFORMATION_SHAPE =
    ['Bold', 'Italic', 'Underline',
        'FontName', 'FontSize', 'FontColor', 'BackgroundColor', 'Image',
        '|',
        'Alignments', 'NumberFormatList', 'BulletFormatList', 'SuperScript', 'SubScript',
        'Outdent', 'Indent', '|',
        'CreateTable', '|',
    ];

export const HTML_EDITOR_EQUIPMENT =
    ['SourceCode', 'Bold', 'Italic', 'Underline',
        'FontName', 'FontSize', 'FontColor', 'BackgroundColor', 'Image',
        '|',
        'Alignments', 'NumberFormatList', 'BulletFormatList', 'SuperScript', 'SubScript',
        'Outdent', 'Indent', '|',
        'CreateTable', '|',
    ];
export const ALARMA = 1;
export const ENCLAVAMIENTO = 2;
export const LAZO = 3;
export const PFD_ID = 4;

export const REGEX_COLOR_HEXADECIMAL = /^([a-fA-F0-9]){6}$/;

export const MAP_MODE_CREATE = 1;
export const MAP_MODE_EDIT = 2;
export const MAP_MODE_SHOW_ALL = 3;

export enum MapMode {
    CREATE = 1,
    EDIT = 2,
    SHOW_ALL = 3
}

export const SHAPE_OPACITY = 1;
export const SHAPE_FILL_OPACITY = 0.3;