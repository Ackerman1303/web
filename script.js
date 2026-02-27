// CONTADOR DESDE 26-10-2023
function actualizarContador() {
    const inicio = new Date("2023-10-26T00:00:00");
    const ahora = new Date();
    const diff = ahora - inicio;

    const dias = Math.floor(diff / (1000*60*60*24));
    const horas = Math.floor((diff / (1000*60*60)) % 24);
    const minutos = Math.floor((diff / (1000*60)) % 60);
    const segundos = Math.floor((diff / 1000) % 60);

    document.getElementById("contador").innerHTML =
        `${dias} días ${horas} horas ${minutos} min ${segundos} seg`;
}
setInterval(actualizarContador, 1000);


// SISTEMA DE VIGENCIA CADA 26
function verificarVigencia(){
    const hoy = new Date();
    let renovacion = new Date(hoy.getFullYear(), hoy.getMonth(), 26);

    if(hoy.getDate() > 26){
        renovacion.setMonth(renovacion.getMonth() + 1);
    }

    let diferencia = renovacion - hoy;

    if(hoy.getDate() === 26){
        confetti({ particleCount: 200, spread: 120 });
        return "💖 Hoy es día oficial de renovación 💖";
    }

    let dias = Math.floor(diferencia / (1000*60*60*24));
    let horas = Math.floor((diferencia / (1000*60*60)) % 24);

    return `Tu licencia se renueva en ${dias} días y ${horas} horas 💕`;
}

document.getElementById("vigencia").innerHTML = verificarVigencia();


// LOGIN
function login() {
    const nombre = document.getElementById("nombre").value;
    const pass = document.getElementById("password").value;

    if(nombre === "Vanessa Yaneth Gutierrez Morales" && pass === "26102023"){
        document.querySelector(".login").style.display = "none";
        document.getElementById("app").classList.remove("hidden");
    } else {
        alert("Datos incorrectos 💔");
    }
}


// RENOVAR LICENCIA
function renovar(){
    const pareja = prompt("¿Cómo se llama tu pareja?");
    if(pareja !== "Alejandro Zamitiz Alatriste") return alert("Incorrecto 😜");

    const fecha = prompt("¿Fecha de creación? (26-10-2023)");
    if(fecha !== "26-10-2023") return alert("Incorrecto 😅");

    confetti({ particleCount: 200, spread: 120 });

    document.getElementById("contenido").innerHTML = `
        <div class="licencia" id="licenciaPDF">
            <h2>💖 LICENCIA RENOVADA 💖</h2>
            <p>Otorgada oficialmente a:</p>
            <h3>Vanessa Yaneth Gutierrez Morales</h3>
            <p>y</p>
            <h3>Alejandro Zamitiz Alatriste</h3>
            <p>Válida hasta el próximo día 26</p>
            <p>Fecha: ${new Date().toLocaleDateString()}</p>
            <img src="https://cdn-icons-png.flaticon.com/512/833/833472.png" class="sello">
        </div>
        <button onclick="descargarPDF()">Descargar PDF</button>
    `;
}


// PDF
function descargarPDF(){
    const element = document.getElementById("licenciaPDF");
    html2pdf().from(element).save("Licencia_Renovada.pdf");
}


// CLAUSULAS
function verClausulas(){
    alert("📜 Besos ilimitados 💋\n📜 Abrazos obligatorios 🤗\n📜 Amor eterno ♾️");
}


// CONTRATO ORIGINAL
function verContrato(){
    document.getElementById("contenido").innerHTML = `
        <div class="licencia">
            <h2>📜 Contrato Original</h2>
            <p>Firmado el 26 de Octubre de 2023</p>
            <p>Ambas partes acuerdan amor sincero, respeto mutuo y renovación mensual automática.</p>
        </div>
    `;
}


// CARTA
function verCarta(){
document.getElementById("contenido").innerHTML = `
<div class="licencia">
<h2>💖 Carta Especial 💖</h2>
<p>
Amor, primero que nada quise preparar algo especial,
sé que tal vez sea raro hacer esto,
tal vez no sea lo que esperabas,
pero lo que quería era hacer algo diferente y especial.

Disculpa si no pudo quedar más bonito,
pero mi intención es decirte que te amo demasiado,
y más hoy que cumplimos un mesesito más.

Gracias por renovar esto,
tal vez no sea algo como un dispositivo o computadora,
pero para mí es algo muy especial poder hacer algo así contigo.

De verdad muchas gracias,
y en serio que te amo con toda el alma y corazón.

Feliz cumple mes, corazón 💕

Quien te ama y te quiere con toda el alma —
<strong>Alexito 💖</strong>
</p>
</div>
`;
}