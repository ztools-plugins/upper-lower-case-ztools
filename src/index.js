// ytools
const ytools = window.utools || window.ztools
// ytools end

window.exports = {
    'to-lowercase-help': {
        mode: 'none',
        args: {
            enter: (action, b, c) => {
                console.log('enter2', action, b, c)
                ytools.hideMainWindow()
                ytools.outPlugin()
            }
        }
    },
    'to-lowercase': {
        mode: 'none',
        args: {
            enter: (action, b, c) => {
                console.log('enter2', action, b, c)
                const { code, type, payload } = action
                if (!payload) {
                    return
                }
                ytools.copyText(payload.toLowerCase())
                ytools.hideMainWindow()
                ytools.outPlugin()
            }
        }
    },
    'to-uppercase': {
        mode: 'none',
        args: {
            enter: (action, b, c) => {
                console.log('enter2', action, b, c)
                const { code, type, payload } = action
                if (!payload) {
                    return
                }
                ytools.copyText(payload.toUpperCase())
                ytools.hideMainWindow()
                ytools.outPlugin()
            }
        }
    },
}
