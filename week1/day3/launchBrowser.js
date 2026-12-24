function launchBrowser(browserName) {
    if (browserName === "chrome") {
        console.log("Launching Chrome browser");
    } else if (browserName === "firefox") {
        console.log("Launching Firefox browser");
    } else if (browserName === "safari") {
        console.log("Launching Safari browser");
    } else {
        console.log("Browser not supported.");
    }
}

function runTests(testType) {
    switch (testType) {
        case "sanity":
            console.log("Running sanity tests");
            break;

        case "regression":
            console.log("Running regression tests");
            break;

        default:
            console.log("Running smoke tests.");
            break;
    }
}

let browserName = "chrome";
launchBrowser(browserName);

browserName = "firefox";
launchBrowser(browserName);

browserName = "safari";
launchBrowser(browserName);

browserName = "edge";
launchBrowser(browserName);

let testType = "sanity";
runTests(testType);

testType = "regression";
runTests(testType);

testType = "smoke";
runTests(testType);