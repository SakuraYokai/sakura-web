import { backdrop } from "./RenderingEngine";

const greeting: string = "Welcome to SakuraYokai!";

console.log(greeting);

// Example: Change the page title
const heading = document.querySelector<HTMLHeadingElement>("h1");

if (heading) {
    //heading.textContent = greeting;
}

backdrop();
