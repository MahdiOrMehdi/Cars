// Red Car Colors
const buttons = document.querySelectorAll('.btn')
const DisplayImage = document.getElementById('Display-Image')
const MDisplayImage = document.getElementById('MDisplay-Image')

buttons.forEach(button => {
    button.addEventListener("click", ()=> {
        buttons.forEach(btn => btn.innerHTML = '')
        button.innerHTML = `<i class="fas fa-check text-blue-950"></i>`
        const btnImage = button.getAttribute('data-img')
        DisplayImage.src = btnImage
        MDisplayImage.src = btnImage
    })
})

// Gray Car Colors
const Gbuttons = document.querySelectorAll('.Gbtn')
const GDisplayImage = document.getElementById('GDisplay-Image')
const GMDisplayImage = document.getElementById('GMDisplay-Image')

Gbuttons.forEach(button => {
    button.addEventListener("click", ()=> {
        Gbuttons.forEach(btn => btn.innerHTML = '')
        button.innerHTML = `<i class="fas fa-check text-blue-950"></i>`
        const GbtnImage = button.getAttribute('data-img')
        GDisplayImage.src = GbtnImage
        GMDisplayImage.src = GbtnImage
    })
})

// Gray Car Image
const Images = document.querySelectorAll('.Image-btn')
const IDisplayImage = document.getElementById('IDisplay-Image')

Images.forEach(button => {
    button.addEventListener("click", ()=> {
        Images.forEach(btn => btn.classList.remove('brightness-50'))
        button.classList.add('brightness-50')
        const IbtnImage = button.getAttribute('data-img')
        IDisplayImage.src = IbtnImage

        const GrayCarImage = document.getElementById('Gray-Car-Image')
        GrayCarImage.addEventListener('click', ()=> {
        IDisplayImage.src = '/assets/images/Gray-Car.png'
        Images.forEach(btn => btn.classList.remove('brightness-50'))
        })
    })
})

// Red Car Image
const RImages = document.querySelectorAll('.RImage-btn')
const IRDisplayImage = document.getElementById('IRDisplay-Image')

RImages.forEach(button => {
    button.addEventListener("click", ()=> {
        RImages.forEach(btn => btn.classList.remove('brightness-50'))
        button.classList.add('brightness-50')
        const IbtnImage = button.getAttribute('data-img')
        IRDisplayImage.src = IbtnImage

        const RedCarImage = document.getElementById('Red-Car-Image')
        RedCarImage.addEventListener('click', ()=> {
        IRDisplayImage.src = '/assets/images/Red-Big-Car.png'
        RImages.forEach(btn => btn.classList.remove('brightness-50'))
        })
    })
})