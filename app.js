// esto viene del backend
// Para DEMO puedes usar uno sandbox
const captureContext = "PEGA_AQUÍ_TU_CAPTURE_CONTEXT_SANDBOX"; //capture context

// Inicializa Flex
const flex = new Flex(captureContext);

// Configura Microform
const microform = flex.microform({
  styles: {
    input: {
      'font-size': '16px',
      'color': '#333'
    }
  }
});

// Campo número de tarjeta (iframe)
const cardNumber = microform.createField('number');
cardNumber.load('#card-number');

// Campo CVV (iframe)
const securityCode = microform.createField('securityCode');
securityCode.load('#security-code');
//no esta aplicado a la fecha de expiración
// Botón pagar
document.getElementById('payBtn').addEventListener('click', () => {

  const expMonth = document.getElementById('expMonth').value;
  const expYear = document.getElementById('expYear').value;

  microform.createToken(
    {
      expirationMonth: expMonth,
      expirationYear: expYear
    },
    (err, token) => {
      if (err) {
        document.getElementById('result').innerText =
          'Error:\n' + JSON.stringify(err, null, 2);
        return;
      }

      // 👇 Esto es lo ÚNICO que luego mandarías al backend
      document.getElementById('result').innerText =
        'Token generado (demo):\n' + JSON.stringify(token, null, 2);
    }
  );
});
