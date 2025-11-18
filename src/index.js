window.exports = {
    'json-help': {
        mode: 'none',
        args: {
            enter: (action, b, c) => {
                console.log('enter2', action, b, c)
                window.utools.hideMainWindow()
                window.utools.outPlugin()
            }
        }
    },
    'json-format': {
        mode: 'none',
        args: {
            enter: (action, b, c) => {
                console.log('enter2', action, b, c)
                const { code, type, payload } = action
                if (!payload) {
                    return
                }
                utools.copyText(JSON.stringify(JSON.parse(payload), null, 4))
                window.utools.hideMainWindow()
                window.utools.outPlugin()
            }
        }
    },
    'json-compress': {
        mode: 'none',
        args: {
            enter: (action, b, c) => {
                console.log('compress enter', action, b, c)
                const { code, type, payload } = action
                if (!payload) {
                    return
                }
                utools.copyText(JSON.stringify(JSON.parse(payload)))
                window.utools.hideMainWindow()
                window.utools.outPlugin()
            }
        }
    },
}
