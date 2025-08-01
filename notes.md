- [x] Conexion a la db
- [x] Controladores
- [x] Vistas/rutas
- [x] Modelos
- [] Auth
- [] Consultas
- [] Relaciones

### Observaciones

Cómo cambiar el nombre de una tabla desde sequelize?
auth
permisos

evitar enviar el password al cliente.

Cuando el usuario completa sus datos en el formulario de login, brcypt lo que hace es tomar esos datos, busca el usuario en la db y si lo encuentra compara el password enviado con justamente el usuario encontrado, y si coinciden el back puede retornar el usuario/token?

la secret key debe ser un string largo y aleatorio, no puede corto o predecible
Tokens de acceso suelen durar 1hs y los refresh token pueden durar más. No se recomienda guardarlo en el localStorage, sessionStorage. Se recomienda en cookies que son menos vulnerables a ataques cross-site scripting(xss).
Tienen una capa de seguridad adicional llamada httonly, que evita que no puedan ser accesidas a través de js. Solo son accedidas en la petición del servidor
Tienen un tiempo de expiración
El cliente no tiene la responsabilidad de guardar el token

cookie parser: middleware

```js
const { password: _, ...publicUser } = user.dataValues;

//
res.cookie("token", token, {
  httpOnly: true,
  secure: true, // Set to true if using HTTPS
  sameSite: "strict", // Adjust based on your needs
  maxAge: 1000 * 60 * 60,
});
```
