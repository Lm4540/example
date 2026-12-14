module.exports = [
    {
        "name": "Administrar usuarios",
        "explication": "Habilita todas las funciones para crear, actualizar, habilitar y bloquear usuarios",
        "group": "Sistema",
        "permission": "admin_users"
    },
    {
        "name": "Desbloquear usuarios",
        "explication": "Habilita la opcion de desbloquear usuarios bloqueados por intentos fallidos",
        "group": "Sistema",
        "permission": "unblock_users"
    },
    {
        "name": "Resetear Contraseñas",
        "explication": "Habilita la opcion de resetear la contraseña de colocando la contraseña por defecto.",
        "group": "Sistema",
        "permission": "reset_password"
    },
    {
        "name": "Establecer Permisos de usuario",
        "explication": "Permite establecer permisos temporales y permisos especiales a los usuarios existentes",
        "group": "Sistema",
        "permission": "set_user_permission"
    },
    {
        "name": "Establecer Permisos de Rol",
        "explication": "Permite establecer permisos temporales y permisos especiales a los Roles existentes",
        "group": "Sistema",
        "permission": "set_role_permission"
    },
    {
        "name": "Administrar variables del Sistema",
        "explication": "permite establecer variables del sistema, solo debe concedersde permiso a personas con conociento tecnico",
        "group": "Sistema",
        "permission": "admin_variables"
    },
    {
        "name": "Crear Producto",
        "explication": "Habilita las opciones de creacion de productos",
        "group": "Inventario",
        "permission": "create_product"
    },
    {
        "name": "Actualizar producto",
        "explication": "Habilita las opciones de actualizacion de productos",
        "group": "Inventario",
        "permission": "update_product"
    },
    {
        "name": "Registrar Proveedores",
        "explication": "Habilita las opciones de creacion de proveedores",
        "group": "Inventario",
        "permission": "create_provider"
    },
    {
        "name": "Actualizar Proveedores",
        "explication": "Habilita las opciones de Actualizacion de Proveedores",
        "group": "Inventario",
        "permission": "update_provider"
    },
    {
        "name": "Verificar Inventario Fisico",
        "explication": "Permite Colaborar en la verificacicon producto a producto durante el proceso de Inventario Fisico, pero no permite que se aperturen o se finalizen los procesos de inventario Fisico",
        "group": "Inventario",
        "permission": "check_physical_inventory"
    },
    {
        "name": "Finalizar Proceso de Inventario Fisico",
        "explication": "Permite Finalizar proceso de Inventario Fisico",
        "group": "Inventario",
        "permission": "finish_physical_inventory"
    },
    {
        "name": "Iniciar Proceso de Inventario Fisico",
        "explication": "Permite Iniciar proceso de Inventario Fisico",
        "group": "Inventario",
        "permission": "init_physical_inventory"
    },
    {
        "name": "Separar productos",
        "explication": "Permite Separar un producto en varios productos diferentes",
        "group": "Inventario",
        "permission": "unmerge_product"
    },
    {
        "name": "Unir productos",
        "explication": "Permite Unir varios productos en un unico producto",
        "group": "Inventario",
        "permission": "merge_product"
    },
    {
        "name": "Realizar Ajustes de Inventario",
        "explication": "Permite realizar ajustes de ingreso y egreso de unidades en inventario",
        "group": "Inventario",
        "permission": "adjust_inventory"
    },
    {
        "name": "Ingreso de Producto por compras",
        "explication": "Permite realizar el proceso de recepcion de productos por compras",
        "group": "Inventario",
        "permission": "in_purchased_products"
    },
    {
        "name": "Despacho de Productos por Ventas",
        "explication": "Permite dar por despachados los productos por ventas en el sistema",
        "group": "Inventario",
        "permission": "out_sold_products"
    },
    {
        "name": "Trasladar productos a otro Almacen",
        "explication": "Permite realizar traslado de productos desde el almacen al que pertenece el usuario",
        "group": "Inventario",
        "permission": "trasnfer_between_warehouses"
    },
    {
        "name": "Trasladar productos desde cualquier Almacen",
        "explication": "Permite Trasladar productos desde cualquier almacen",
        "group": "Inventario",
        "permission": "trasnfer_between_all_warehouses"
    },
    {
        "name": "Cerrar Solicitudes de Trasalado",
        "explication": "Permite Cerrar Solicitudes de Trasalado del almacen asignado al usuario",
        "group": "Inventario",
        "permission": "close_requisitions"
    },
    {
        "name": "Cerrar cualquier Solicitud de Trasalado",
        "explication": "Permite Cerrar Solicitudes de Trasalado",
        "group": "Inventario",
        "permission": "close_all_requisitions"
    },
    {
        "name": "Ingresar productos trasladados entre almacenes",
        "explication": "Permite Ingresar los productos trasladados al almacen de destino",
        "group": "Inventario",
        "permission": "receive_transfered_product"
    },
    {
        "name": "Ver la Lista de Reservas",
        "explication": "Permite Vizualizar la lista de Todos los productos reservados",
        "group": "Inventario",
        "permission": "view_reserve_list"
    },
    {
        "name": "Ver Kardex",
        "explication": "Permite visualizar el contenido del reporte Kardex",
        "group": "Inventario",
        "permission": "view_kardex"
    },
    {
        "name": "Trasladar existencias",
        "explication": "Permite trasladar las existencias de un producto a otro",
        "group": "Inventario",
        "permission": "transfer_stock"
    },
    {
        "name": "Actualizar precios de los productos",
        "explication": "Permite Actualizar los precios de los productos desde la vista simpleficada",
        "group": "Inventario/Ventas",
        "permission": "update_price_list"
    },


    {
        "name": "Registro de Clientes",
        "explication": "habilita las opciones de registro de clientes",
        "group": "Ventas",
        "permission": "create_client"
    },

    {
        "name": "Actualizar Clientes",
        "explication": "habilita las opciones de edicion de clientes",
        "group": "Ventas",
        "permission": "update_client"
    },


    {
        "name": "Regitro de Ventas",
        "explication": "Permite iniciar nuevos procesos de ventas",
        "group": "Ventas",
        "permission": "create_sale"
    },
    {
        "name": "Registro de Cobros a Clientes",
        "explication": "Registro de pagos realizados por los clientes",
        "group": "Ventas",
        "permission": "create_client_payment"
    },
    {
        "name": "Revertir Pagos de Clientes",
        "explication": "Permite revertir pagos realizados por los clientes, afectando los saldos de las ventas relacionadas",
        "group": "Ventas",
        "permission": "revert_client_payment"
    },
    {
        "name": "Actualizacion de Ventas de otros usuarios",
        "explication": "Permite agregar detalles o realizar cambios en la venta registrada por otro usuario",
        "group": "Ventas",
        "permission": "update_sales_of_another_user"
    },
    {
        "name": "Actualizacion de Ventas de otra Sucursal",
        "explication": "Permite agregar detalles o realizar cambios en la venta registrada por otro usuario de una sucursal diferente",
        "group": "Ventas",
        "permission": "update_sales_of_another_sucursal"
    },

    {
        "name": "Consultar Informacion de Clientes",
        "explication": "permite acceder al historial de compras y pagos de los clientes",
        "group": "Ventas",
        "permission": "view_client_info"
    },
    {
        "name": "Ventas Rapidas (facturación en tienda)",
        "explication": "Permite realizar el proceso de Facturacion en tienda de ventas que no estan registradas",
        "group": "Ventas",
        "permission": "fast_sales"
    },
    {
        "name": "Finalizar Serie de documentos Comerciales",
        "explication": "Finalizar Serie de facturas",
        "group": "Ventas",
        "permission": "end_invoice_serie"
    },

    {
        "name": "Registrar Series de documentos Comerciales",
        "explication": "Finalizar Serie de facturas",
        "group": "Ventas",
        "permission": "create_invoice_serie"
    },

    {
        "name": "Anular las facturas",
        "explication": "Permite la anulacion de facturas ya registradas",
        "group": "Ventas",
        "permission": "revoke_invoice_documents"
    },

    {
        "name": "Ver reporte de ventas con costos",
        "explication": "Permite Ver reporte de ventas con costos",
        "group": "Ventas",
        "permission": "view_invoice_report_with_cost"
    },

    {
        "name": "Ver reporte de ventas para Comisiones",
        "explication": "Permite Ver reporte de ventas para comissiones",
        "group": "Ventas",
        "permission": "view_commission_report"
    },

    {
        "name": "Habilitar/inhabilitar promociones",
        "explication": "Permite Habilitar y deshabilitar las promociones",
        "group": "Ventas",
        "permission": "allow_promotion"
    },
    {
        "name": "Eliminar promociones",
        "explication": "Eliminar las promociones",
        "group": "Ventas",
        "permission": "destroy_promotion"
    },

    {
        "name": "Acceso al modulo de Facturacion RRHH",
        "explication": "Permiso para acceder al modulo de Recursos Humanos",
        "group": "Recursos Humanos",
        "permission": "access_to_rrhh"
    },
    {
        "name": "Acceso al modulo de Facturacion Compras",
        "explication": "Permiso para acceder al modulo de Compras",
        "group": "Utilidades",
        "permission": "access_to_purchases"
    },

    {
        "name": "Acceso al modulo de Facturacion Modo POS",
        "explication": "Permiso para acceder al modulo POS",
        "group": "Utilidades",
        "permission": "access_to_POS_mode"
    },
    {
        "name": "Acceso al modulo de Utilidades",
        "explication": "Permiso para acceder al modulo de logistica",
        "group": "Utilidades",
        "permission": "access_to_tools"
    },

    {
        "name": "Acceso al modulo de Logistica",
        "explication": "Permiso para acceder al modulo de logistica",
        "group": "Logistica",
        "permission": "access_to_logistics"
    },

    {
        "name": "marcar Reservas realizadas",
        "explication": "Permite marcar como reservado el producto en las ventas agregadas",
        "group": "Logistica",
        "permission": "check_reservations"
    },
    {
        "name": "Identificar producto de ventas",
        "explication": "Permite identificar o cambiar el producto seleccionado por el vendedor cuando realiza el registro de la venta",
        "group": "Logistica",
        "permission": "identify_product"
    },
    {
        "name": "Impresión de Viñetas",
        "explication": "permite realizar el proceso de Impresión de Viñetas",
        "group": "Logistica",
        "permission": "print_labels"
    },
    {
        "name": "Reabrir ventas cerradas",
        "explication": "Permite reabrir ventas cerradas pero aun no entregadas para realizar modificaciones o agregar productos faltantes",
        "group": "Logistica",
        "permission": "reopen_sales"
    },
    {
        "name": "Anular y Liberar Pedidos",
        "explication": "Anular y Liberar Ventas / Pedidos",
        "group": "Logistica",
        "permission": "revoke_sales"
    },

    {
        "name": "Quitar detalles ya revisados y apartados en las ventas",
        "explication": "Permite quitar detalles ya revisados en las ventas",
        "group": "Logistica",
        "permission": "revoke_sales_details"
    },


    {
        "name": "Registro de Compras",
        "explication": "Permite registrar compras",
        "group": "Compras",
        "permission": "create_purchase"
    },
    {
        "name": "Ver Costo de las compras",
        "explication": "Permite vizualizar el prorrateo de una compra",
        "group": "Compras",
        "permission": "view_product_cost"
    },


    {
        "name": "Registro de costos en compras",
        "explication": "Permite agregar los costos a las compras registradas",
        "group": "Compras",
        "permission": "create_purchase_cost"
    },
    {
        "name": "Ver Reportes de Ventas ",
        "explication": "permite vizualizar los reportes de compras reali<zadas",
        "group": "Finanzas",
        "permission": "view_sales_report"
    },
    {
        "name": "Administrar Cuentas por cobrar",
        "explication": "permite realizar la gestion de cuentas por cobrar",
        "group": "Finanzas",
        "permission": "admin_receibable_account"
    },
    {
        "name": "Administrar Cuentas por pagar",
        "explication": "Permite administrar las cuentas por pagar",
        "group": "Finanzas",
        "permission": "admin_payable_accounts"
    },
    {
        "name": "Administrar caja Chica de la Sucursal a la que pertenece",
        "explication": "Permite administrar la caja chica de la sucursal",
        "group": "Finanzas",
        "permission": "admin_petty_cash"
    },
    {
        "name": "Ver reportes de caja Chica",
        "explication": "Permite revisar los movimientos de caja chica",
        "group": "Finanzas",
        "permission": "view_petty_cash"
    },
    {
        "name": "Administrar Cualquier caja chica",
        "explication": "Permite administrar la caja chica de cualquier sucursal",
        "group": "Finanzas",
        "permission": "admin_all_petty_cash"
    },

    {
        "name": "Crear Arqueo de Caja de Efectivo ",
        "explication": "Permite abrir el proceso de Arqueo de caja de Efectivo",
        "group": "Finanzas",
        "permission": "create_petty_cash_clossing"
    },
    {
        "name": "Verificar Arqueo de caja de Efectivo realizado por el mismo usuario",
        "explication": "Permite finalizar y cerrar el Arqueo de caja de efectivo, creado por el mismo usuario que lo realizo",
        "group": "Finanzas",
        "permission": "verify_self_petty_cash_closing"
    },
    {
        "name": "Verificar Arqueo de caja de Efectivo",
        "explication": "Permite finalizar y cerrar el Arqueo de caja de efectivo",
        "group": "Finanzas",
        "permission": "verify_petty_cash_clossing"
    },

    {
        "name": "Ver los Arqueos de caja de Efectivo",
        "explication": "Permite ver los arqueos de caja de efectivo",
        "group": "Finanzas",
        "permission": "view_petty_cash_clossing"
    },

    {
        "name": "Consignar saldo en caja",
        "explication": "Permite Retirar y Devolver saldo en caja",
        "group": "Finanzas",
        "permission": "consignar_saldo_en_caja"
    },

    {
        "name": "Reimprimir Vales de Caja",
        "explication": "Permite volver a imprimir los vales de caja chica, persimos disponible solo para los administradores",
        "group": "Finanzas",
        "permission": "reprint_petty_cash_vouchers"
    },
    {
        "name": "Comando apertura de caja Registradora",
        "explication": "Permite forzar la apertura de la caja registradora, siempre y cuando no este bloqueada con llave",
        "group": "Finanzas",
        "permission": "force_cash_drawer_open"
    },

    {
        "name": "Ver Reportes Contables",
        "explication": "Este permiso unico y General, habilita el acceso a todos los reportes destinados para ayudar a agilizar el trabajo contable",
        "group": "Finanzas",
        "permission": "view_accounting_reports"
    },
    {
        "name": "Administrar Catálogos web",
        "explication": "Administrar Catalogos",
        "group": "Web",
        "permission": "admin_web_catalogs"
    },
    {
        "name": "Invalidar DTE",
        "explication": "Invalidar DTE",
        "group": "DTE",
        "permission": "invalidate_dte"
    },

    {
        "name": "Generar DTE Manualmente",
        "explication": "Generar DTE Manualmente",
        "group": "DTE",
        "permission": "generar_dte_manuales"
    },
    {
        "name": "Gestionar y ajustar Cobro Contra Entrega",
        "explication": "Permite ajustar montos de envío y precios de pedidos Cobro Contra Entrega, marcar como entregados o registrar paquetes devueltos",
        "group": "Ventas",
        "permission": "adjust_cod_sale_amounts"
    },
    {
        "name": "Ver Reporte de Stock Retenido",
        "explication": "Permite ver el reporte de productos en stock con mayor tiempo sin movimiento de salida",
        "group": "Inventario",
        "permission": "view_stagnant_stock"
    }





]