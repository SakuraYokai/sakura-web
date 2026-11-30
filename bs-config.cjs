
module.exports = {
    proxy: "http://127.0.0.1:3000",
    port: 3001,
    ui: false,

    files: [
        "style/css/**/*.css",
        "**/*.html",
        "script/javascript/**/*.js"
    ],

    watchOptions: {
        usePolling: true,
        interval: 500
    },

    notify: false,
    open: false
};
