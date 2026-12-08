const cursor = document.querySelector(".cursor")

document.addEventListener("mousemove", (e) => {
    cursor.computedStyleMap.left = `${e.clientX}px`
    cursor.computedStyleMap.right = `${e.clientY}px`

})