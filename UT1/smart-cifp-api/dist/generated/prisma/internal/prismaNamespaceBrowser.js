"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.estados_calderaOrderByRelevanceFieldEnum = exports.estados_radiadoresOrderByRelevanceFieldEnum = exports.lecturasOrderByRelevanceFieldEnum = exports.temperatura_programadaOrderByRelevanceFieldEnum = exports.usuariosOrderByRelevanceFieldEnum = exports.estanciasOrderByRelevanceFieldEnum = exports.NullsOrder = exports.rolesOrderByRelevanceFieldEnum = exports.SortOrder = exports.Estados_calderaScalarFieldEnum = exports.Estados_radiadoresScalarFieldEnum = exports.LecturasScalarFieldEnum = exports.Temperatura_programadaScalarFieldEnum = exports.UsuariosScalarFieldEnum = exports.EstanciasScalarFieldEnum = exports.RolesScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.Decimal = void 0;
const runtime = __importStar(require("@prisma/client/runtime/index-browser"));
exports.Decimal = runtime.Decimal;
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    roles: 'roles',
    estancias: 'estancias',
    usuarios: 'usuarios',
    temperatura_programada: 'temperatura_programada',
    lecturas: 'lecturas',
    estados_radiadores: 'estados_radiadores',
    estados_caldera: 'estados_caldera'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.RolesScalarFieldEnum = {
    id: 'id',
    nombre: 'nombre'
};
exports.EstanciasScalarFieldEnum = {
    codigo_estancia: 'codigo_estancia',
    metros: 'metros',
    n_radiadores: 'n_radiadores'
};
exports.UsuariosScalarFieldEnum = {
    email: 'email',
    nombre: 'nombre',
    apellidos: 'apellidos',
    password: 'password',
    id_rol: 'id_rol'
};
exports.Temperatura_programadaScalarFieldEnum = {
    id: 'id',
    temperatura_confort: 'temperatura_confort',
    fecha: 'fecha',
    horas: 'horas',
    minutos: 'minutos',
    segundos: 'segundos',
    codigo_estancia: 'codigo_estancia'
};
exports.LecturasScalarFieldEnum = {
    id: 'id',
    temperatura_aula: 'temperatura_aula',
    humedad_aula: 'humedad_aula',
    fecha: 'fecha',
    horas: 'horas',
    minutos: 'minutos',
    segundos: 'segundos',
    fecha_hora: 'fecha_hora',
    codigo_estancia: 'codigo_estancia'
};
exports.Estados_radiadoresScalarFieldEnum = {
    id: 'id',
    estado_radiadores: 'estado_radiadores',
    fecha: 'fecha',
    horas: 'horas',
    minutos: 'minutos',
    segundos: 'segundos',
    codigo_estancia: 'codigo_estancia'
};
exports.Estados_calderaScalarFieldEnum = {
    id: 'id',
    estado_caldera: 'estado_caldera',
    fecha: 'fecha',
    horas: 'horas',
    minutos: 'minutos',
    segundos: 'segundos'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.rolesOrderByRelevanceFieldEnum = {
    nombre: 'nombre'
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.estanciasOrderByRelevanceFieldEnum = {
    codigo_estancia: 'codigo_estancia'
};
exports.usuariosOrderByRelevanceFieldEnum = {
    email: 'email',
    nombre: 'nombre',
    apellidos: 'apellidos',
    password: 'password'
};
exports.temperatura_programadaOrderByRelevanceFieldEnum = {
    codigo_estancia: 'codigo_estancia'
};
exports.lecturasOrderByRelevanceFieldEnum = {
    codigo_estancia: 'codigo_estancia'
};
exports.estados_radiadoresOrderByRelevanceFieldEnum = {
    estado_radiadores: 'estado_radiadores',
    codigo_estancia: 'codigo_estancia'
};
exports.estados_calderaOrderByRelevanceFieldEnum = {
    estado_caldera: 'estado_caldera'
};
//# sourceMappingURL=prismaNamespaceBrowser.js.map