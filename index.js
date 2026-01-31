function Stopwatch() {
    let duration = 0;
    let start = null;
    let end = null;
    let running = false;

    this.getDuration = function () {
        return duration;
    };

    this.start = function () {
        if (running) {
            throw new Error("Stopwatch already running");
        }

        running = true;
        start = Date.now();
    };

    this.stop = function () {
        if (!running) {
            throw new Error("Stopwatch is not running");
        }

        running = false;
        end = Date.now();

        const seconds = (end - start) / 1000;
        duration += seconds;
    };

    this.reset = function () {
        duration = 0;
        running = false;
        start = null;
        end = null;
    };
}


const sw = new Stopwatch();
sw.start();

setTimeout(() => {
    sw.stop();
    console.log("Thời gian đã chạy (giây):", sw.getDuration()); // Khoảng 2s
    
    sw.reset();
    console.log("Đã reset, thời gian:", sw.getDuration()); // 0
}, 2000);