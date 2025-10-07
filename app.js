const parent = React.createElement("div",{id:"parent"},React.createElement("div",{id:"child"},React.createElement("h1",{},"this is H1 from React")))
console.log(parent)

const heading = React.createElement("h1",{},"Hello World From React !")
const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(parent)