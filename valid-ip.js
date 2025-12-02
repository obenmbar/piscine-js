const findIP = (ipadres) => {
    const OCTET_PATTERN = '(?:0|[1-9]\\d?|1\\d{2}|2[0-4]\\d|25[0-5])';

    const PORT_PATTERN = '(?::(?:6553[0-5]|655[0-2]\\d|65[0-4]\\d{2}|6[0-4]\\d{3}|[1-5]\\d{4}|[1-9]\\d{0,3}|0))';

    const regex = new RegExp(
        OCTET_PATTERN +
        '(?:\\.' + OCTET_PATTERN + '){3}' +
        PORT_PATTERN + '?',
        'g'
    );

    return ipadres.match(regex) || [];
};

