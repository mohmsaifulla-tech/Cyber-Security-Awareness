(() => {
    const isLiveServer =
        ["localhost", "127.0.0.1"].includes(window.location.hostname) &&
        window.location.port === "5500";
    const apiOrigin = isLiveServer
        ? `${window.location.protocol}//${window.location.hostname}:5000`
        : "";

    window.CyberSafeAPI = {
        url(path) {
            return `${apiOrigin}${path}`;
        },
        fetch(path, options = {}) {
            return window.fetch(this.url(path), {
                ...options,
                credentials: "include",
            });
        },
    };
})();
