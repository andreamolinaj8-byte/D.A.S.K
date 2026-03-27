const productos=[
    {id:1, nombres:"combo universitario", precio:15.000, img:"IMG/kit universitario.jpg" },
    {id:2, nombres:"kit escritorio", precio:12.000 ,img:"IMG/kit escritorio.jpg"},
    {id:3, nombres:"Combo Marcadores de pagina ", precio:8.000, img:"IMG/separadores de pagina.jpg"},
    {id:4, nombres:"Resaltadores x8 ", precio:20.000, img:"IMG/combo resaltadores.jpg"},
    {id:5, nombres:"Cartuchera Stich azul ", precio:25.000, img:"IMG/cartuchera sitch azul.jpg"},
    {id:6, nombres:"Cartuchera Stich morada", precio:35.000, img:"IMG/cartuchera x 3 stich.jpg"},
    {id:7, nombres:"Caja colores ", precio:15.500, img:"IMG/caja colores.jpg"},
    {id:8, nombres:"Cartuchera barca ", precio:29.900, img:"IMG/cartuchera barca.jpg"},
    {id:9, nombres:"Maleta barcelona ", precio:235.000, img:"IMG/maleta barca.jpg"},
    {id:10, nombres:"Stand maletas niñas ", precio:185.000, img:"IMG/stan hello kitty,kuromi.jpg"},
    {id:11, nombres:"resma carta en caja ", precio:14.900, img:"IMG/resma papel.jpg"},
    {id:12, nombres:"cartuchera surtidas ", precio:25.000, img:"IMG/cartucheras surtidas.jpg"},
    {id:13, nombres:"Stand cuaderno niñas ", precio:9.000, img:"IMG/stan cuaderno niñas.jpg"},
    {id:14, nombres:"Stand cuadernos niños ", precio:9.000, img:"IMG/stand cuaderno niños.jpg"},
    {id:15, nombres:"Stand Maleta ", precio:144.000, img:"IMG/stand de maletas.jpg"}
]

     function agregarAlCarrito(id){

        let agregarAlCarrito = JSON.parse(localStorage.getItem("carrito")) ||  []; 

        let producto = productos.find(function(p){

            return p.id ===id;
        });

        agregarAlCarrito.push(producto);

        localStorage.setItem("carrito", JSON.stringify(carrito));

        alert("producto fue  agregado al carrito")

     }

function mostrarCarrito(){
    let agregarAlCarrito = JSON.parse(localStorage.getItem("carrito")) ||  [];

    let contenedor=document.getElementById("carrito-container")

    if(!contenedor) return;

    contenedor.textContent=""

    let total=0;

    carrito.forEach(function(producto , index){
        contenedor.innerHTML +=
        "<div>" +
        "img src=" + producto.img + "width='100'>"
        "<p>" + producto.nombres + "</p>" +
        "<p>" + producto.precio + "</p>"
        "</div>";

        total =total + producto.precio;
    })

let totalElemento= document.getElementById("total precio")
totalElemento.textContent = total

}
function vaciarcarrito(){
    localStorage.removeItem("carrito");
    mostrarCarrito();
}
mostrarCarrito()