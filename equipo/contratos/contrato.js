/* =====================================================================
   Texto del contrato. ÚNICO ARCHIVO A EDITAR cuando cambie la redacción.
   Fuente: Claude Doc "Contrato de servicios de espacio de trabajo".
   Cuando el abogado lo apruebe: actualizar CLAUSULAS y poner APROBADO en true
   (así deja de imprimirse la marca BORRADOR).
   ===================================================================== */
window.CONTRATO = {
  APROBADO: false,
  VERSION: '18/12/2026',
  EMPRESA: {
    razon: 'Martinez Lorenze S.A.S.', cuit: '30-71890820-1',
    firmante: 'Mariano Martinez', cargo: 'socio administrador',
    domicilio: 'Paraná 3580, Olivos, partido de Vicente López, Provincia de Buenos Aires',
    mail: 'contacto@rocketroom.com.ar'
  },
  /* [título, [[número, texto], ...]] · 12.4 solo se imprime si se tilda la opción de ART */
  CLAUSULAS: [
    ['1. Objeto y naturaleza', [
      ['1.1.', 'Rocket Room presta al Cliente servicios de espacio de trabajo en su sede de Paraná 3580, Olivos (la "Sede"), en la modalidad, días y horarios indicados en la Orden de Servicio.'],
      ['1.2.', 'Las partes acuerdan que este Contrato es de prestación de servicios (arts. 1251 y siguientes del Código Civil y Comercial de la Nación) y no constituye locación de inmueble. El Cliente no adquiere la tenencia ni el uso exclusivo de ningún espacio determinado de la Sede.'],
      ['1.3.', 'El Contrato no crea relación laboral, societaria ni de dependencia entre las partes, ni entre Rocket Room y las personas que el Cliente autorice a usar el servicio.']]],
    ['2. Documentos que integran el Contrato', [
      ['2.1.', 'Forman parte del Contrato: (a) estas condiciones generales; (b) la Orden de Servicio firmada (Anexo I) y las que la reemplacen; (c) los Términos y Condiciones de uso de Rocket Room; y (d) las Normas de convivencia y respeto.'],
      ['2.2.', 'Si hubiera contradicción, prevalece la Orden de Servicio sobre estas condiciones generales, y estas sobre los Términos y Condiciones y las Normas de convivencia.'],
      ['2.3.', 'Todo cambio de modalidad, espacio, días, cantidad de personas o precio pactado se instrumenta con una nueva Orden de Servicio firmada por ambas partes, sin necesidad de un nuevo contrato. Las actualizaciones de precio de la cláusula 8 no requieren nueva Orden.'],
      ['2.4.', 'Rocket Room puede modificar los Términos y Condiciones y las Normas de convivencia. Los cambios se comunican por escrito al Cliente con anticipación razonable y rigen desde la fecha indicada en la comunicación.']]],
    ['3. Servicios incluidos', [
      ['3.1.', 'El Abono incluye, sin cargo adicional: uso del espacio contratado, WiFi por fibra, café, mate y té, kitchenette, lockers según disponibilidad, phone booths, climatización, servicio de impresión, recepción, limpieza y reservas por la plataforma de Rocket Room.'],
      ['3.2.', 'Los servicios adicionales que se pacten, como accesos al espacio compartido sumados a un plan de oficina o una tolerancia horaria, se detallan en la Orden de Servicio.']]],
    ['4. Espacio asignado', [
      ['4.1.', 'La Orden de Servicio indica la modalidad contratada: oficina privada para 4 personas, oficina privada para 6 personas o cuenta de equipo en el espacio compartido.'],
      ['4.2.', 'Rocket Room asigna el espacio para cada día de uso. No garantiza una oficina o un puesto determinado, pero sí que el Cliente no será asignado a un espacio de menor capacidad o categoría que el contratado, salvo acuerdo previo con una compensación en el precio.'],
      ['4.3.', 'Cuenta de equipo: el Cliente declara en la Orden de Servicio las personas autorizadas (el "Roster") y, en la modalidad de días fijos, los días de uso. Cualquier persona del Roster puede usar los accesos del equipo; el control se lleva en recepción. El Cliente informa por escrito las altas y bajas del Roster.'],
      ['4.4.', 'En la cuenta de equipo, las personas adicionales en los días fijos se facturan al valor por acceso del plan, según disponibilidad, y el uso en días distintos de los pactados se factura al valor de la modalidad flexible vigente. En la modalidad flexible, los accesos de cada Período vencen al terminar ese Período y no se acumulan.']]],
    ['5. Días y horarios', [
      ['5.1.', 'La Sede funciona de lunes a viernes de 8 a 20 h. Los turnos de media jornada son de 9 a 13 h y de 14 a 18 h. La jornada completa es de 8 a 20 h.'],
      ['5.2.', 'Los días y turnos contratados son los que indica la Orden de Servicio. Los días no utilizados se pierden: no se reintegran, no se acumulan ni se compensan, salvo lo previsto en la cláusula 5.3 (feriados) y en la cláusula 11 (interrupciones).'],
      ['5.3.', 'Feriados: la Sede permanece abierta y los feriados se consideran días hábiles a los fines del Contrato. Si un día contratado cae feriado, el Cliente puede usarlo o reprogramarlo para otro día del mismo Período, sin cargo y según disponibilidad. Si no lo usa ni lo reprograma, se considera una ausencia y el día se pierde.'],
      ['5.4.', 'Meses de cinco semanas: el Abono cubre todas las semanas del Período, incluidas las quintas semanas, sin cargo adicional.'],
      ['5.5.', 'Uso fuera del turno: solo hay tolerancia horaria si está pactada en la Orden de Servicio. Sin ese acuerdo, cada hora o fracción que exceda el turno contratado se factura al valor hora vigente del espacio, junto con el Abono siguiente.']]],
    ['6. Uso del espacio', [
      ['6.1.', 'El Cliente usa el espacio para actividades profesionales lícitas y se obliga a cumplir, y a hacer cumplir a su personal y a sus visitas, los Términos y Condiciones y las Normas de convivencia.'],
      ['6.2.', 'Visitas: el Cliente puede recibir visitas y clientes en su oficina hasta la capacidad máxima de la oficina asignada (4 o 6 personas), contando a su propio personal. Las visitas se anuncian en recepción.'],
      ['6.3.', 'Domicilio: mientras el Contrato esté vigente, el Cliente puede usar la dirección de la Sede como domicilio comercial y para recibir correspondencia. Rocket Room la recibe en recepción y la entrega al Cliente, sin responder por su contenido ni por demoras ajenas. Al terminar el Contrato, el Cliente deja de usar esa dirección y la actualiza ante los organismos y terceros donde la haya declarado, dentro de los 30 días.'],
      ['6.4.', 'El Cliente no puede ceder el Contrato ni ofrecer el espacio a terceros sin autorización escrita de Rocket Room.']]],
    ['7. Precio y pago', [
      ['7.1.', 'El precio mensual (el "Abono") es el indicado en la Orden de Servicio, expresado en pesos y más IVA.'],
      ['7.2.', 'El Abono se factura por períodos mensuales consecutivos, contados desde la fecha de inicio indicada en la Orden de Servicio (cada uno, un "Período").'],
      ['7.3.', 'El Abono se paga por adelantado, antes del inicio de cada Período, por MercadoPago o por transferencia bancaria a la cuenta que Rocket Room indique en la factura.'],
      ['7.4.', 'Los cargos adicionales (horas fuera de turno, personas o días extra, daños) se facturan junto con el Abono siguiente.']]],
    ['8. Actualización del precio', [
      ['8.1.', 'El Abono se actualiza en cuatro fechas fijas por año, iguales para todos los clientes: el 1 de enero, el 1 de abril, el 1 de julio y el 1 de octubre (cada una, una "Fecha de actualización"). Entre una Fecha de actualización y la siguiente, el Abono se mantiene fijo. La actualización se aplica desde el primer Período que comience en la Fecha de actualización o después de ella.'],
      ['8.2.', 'Rocket Room determina cada actualización a partir de la revisión de su estructura de costos. El aumento nunca supera la variación acumulada del Índice de Precios al Consumidor (IPC, nivel general, INDEC) de los tres últimos meses publicados al momento de la actualización. Si el IPC dejara de publicarse, se usa el índice oficial que lo reemplace.'],
      ['8.3.', 'Rocket Room comunica el nuevo Abono por escrito con al menos 30 días de anticipación a la Fecha de actualización, indicando el porcentaje aplicado y la variación del IPC de referencia.'],
      ['8.4.', 'La actualización no se aplica al Cliente que, en la Fecha de actualización, tenga menos de tres meses de antigüedad desde la fecha de inicio. En ese caso, su primera actualización es en la Fecha de actualización siguiente: el Abono pasa al precio de lista vigente de Rocket Room para su modalidad, y el aumento no puede superar la variación acumulada del IPC desde el mes de su fecha de inicio.'],
      ['8.5.', 'Si el Cliente comunica su baja dentro de los 15 días de recibida la notificación de la cláusula 8.3, el Período de preaviso de la cláusula 10.2 se factura con el Abono anterior a la actualización.']]],
    ['9. Falta de pago', [
      ['9.1.', 'Si el Abono no está acreditado al inicio del Período, Rocket Room puede suspender el acceso del Cliente y liberar todas sus reservas futuras, sin necesidad de aviso previo.'],
      ['9.2.', 'Regularizado el pago, se restablece el acceso. Las reservas liberadas se vuelven a asignar según disponibilidad.'],
      ['9.3.', 'Los días de suspensión por falta de pago no se reintegran ni se compensan.']]],
    ['10. Plazo, renovación y baja', [
      ['10.1.', 'El Contrato rige desde la fecha de inicio indicada en la Orden de Servicio, por un Período, y se renueva automáticamente por Períodos sucesivos. No hay plazo mínimo, salvo que la Orden de Servicio fije uno; en ese caso, la misma Orden establece las condiciones de salida anticipada.'],
      ['10.2.', 'Cualquiera de las partes puede terminar el Contrato sin expresión de causa, notificándolo por escrito con al menos un mes completo de anticipación. La baja se hace efectiva al finalizar el Período siguiente al de la notificación, que se presta y se factura normalmente.'],
      ['10.3.', 'Como el Abono se paga por adelantado, la baja no genera recargo ni penalidad, y tampoco da derecho a la devolución del tiempo no utilizado.'],
      ['10.4.', 'Rocket Room puede terminar el Contrato sin preaviso en los casos previstos en la cláusula 14.']]],
    ['11. Interrupciones del servicio', [
      ['11.1.', 'Si por un corte de internet o de energía, o por otra falla de la Sede, el Cliente no puede usar el espacio durante más de la mitad de un turno o jornada contratados, Rocket Room descuenta ese día del Abono siguiente, por la parte proporcional que le corresponda.'],
      ['11.2.', 'Ese descuento es la única compensación por la interrupción. Rocket Room no responde por otros daños ni por lucro cesante derivados de ella.']]],
    ['12. Daños, seguros y responsabilidad', [
      ['12.1.', 'El Cliente responde por los daños que él, su personal o sus visitas causen a la Sede, al mobiliario o al equipamiento, salvo el desgaste normal por el uso. El costo de reparación o reposición se factura aparte, junto con el Abono siguiente.'],
      ['12.2.', 'Rocket Room cuenta con un seguro de responsabilidad civil por los daños que la Sede o su actividad causen a terceros.'],
      ['12.3.', 'Rocket Room no se responsabiliza por pérdidas, robos o daños de objetos personales, equipos o información del Cliente, conforme a los Términos y Condiciones.'],
      ['12.4.', 'Si el Cliente tiene personal en relación de dependencia que use la Sede, entrega antes del inicio el certificado de cobertura de su ART con la nómina de esas personas y una cláusula de no repetición a favor de Martinez Lorenze S.A.S. (CUIT 30-71890820-1), y lo renueva cuando cambie la nómina o venza.']]],
    ['13. Datos personales y confidencialidad', [
      ['13.1.', 'Rocket Room trata los datos del Cliente y de las personas autorizadas, incluido el Roster y el registro de visitas, solo para prestar el servicio, facturar y controlar el acceso, conforme a la Ley 25.326. El Cliente declara contar con el consentimiento de las personas cuyos datos entrega.'],
      ['13.2.', 'Cada parte protege su propia información confidencial. Rocket Room no responde por la información que el Cliente exponga en áreas compartidas.']]],
    ['14. Incumplimientos', [
      ['14.1.', 'Ante el incumplimiento de este Contrato, de los Términos y Condiciones o de las Normas de convivencia, Rocket Room puede, según la gravedad: (a) emitir una advertencia formal; (b) suspender temporalmente el acceso; o (c) terminar el Contrato sin preaviso y sin reintegro, en casos graves o de reincidencia comprobada.']]],
    ['15. Notificaciones, ley aplicable y jurisdicción', [
      ['15.1.', 'Las notificaciones se hacen por escrito a los correos electrónicos indicados en la Orden de Servicio. El de Rocket Room es contacto@rocketroom.com.ar.'],
      ['15.2.', 'El Contrato se rige por las leyes de la República Argentina. Para cualquier controversia, las partes se someten a los tribunales ordinarios del Departamento Judicial de San Isidro, Provincia de Buenos Aires, que es el que corresponde al partido de Vicente López, con renuncia a cualquier otro fuero.']]]
  ]
};
