// ytools
const ytools = window.utools || window.ztools
// ytools end

window.exports = {
    'json-help': {
        mode: 'none',
        args: {
            enter: (action, b, c) => {
                console.log('enter2', action, b, c)
                ytools.hideMainWindow()
                ytools.outPlugin()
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
                ytools.copyText(JSON.stringify(JSON.parse(payload), null, 4))
                ytools.hideMainWindow()
                ytools.outPlugin()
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
                ytools.copyText(JSON.stringify(JSON.parse(payload)))
                ytools.hideMainWindow()
                ytools.outPlugin()
            }
        }
    },
}
