import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models';
export type * from './prismaNamespace';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly roles: "roles";
    readonly estancias: "estancias";
    readonly usuarios: "usuarios";
    readonly temperatura_programada: "temperatura_programada";
    readonly lecturas: "lecturas";
    readonly estados_radiadores: "estados_radiadores";
    readonly estados_caldera: "estados_caldera";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const RolesScalarFieldEnum: {
    readonly id: "id";
    readonly nombre: "nombre";
};
export type RolesScalarFieldEnum = (typeof RolesScalarFieldEnum)[keyof typeof RolesScalarFieldEnum];
export declare const EstanciasScalarFieldEnum: {
    readonly codigo_estancia: "codigo_estancia";
    readonly metros: "metros";
    readonly n_radiadores: "n_radiadores";
};
export type EstanciasScalarFieldEnum = (typeof EstanciasScalarFieldEnum)[keyof typeof EstanciasScalarFieldEnum];
export declare const UsuariosScalarFieldEnum: {
    readonly email: "email";
    readonly nombre: "nombre";
    readonly apellidos: "apellidos";
    readonly password: "password";
    readonly id_rol: "id_rol";
};
export type UsuariosScalarFieldEnum = (typeof UsuariosScalarFieldEnum)[keyof typeof UsuariosScalarFieldEnum];
export declare const Temperatura_programadaScalarFieldEnum: {
    readonly id: "id";
    readonly temperatura_confort: "temperatura_confort";
    readonly fecha: "fecha";
    readonly horas: "horas";
    readonly minutos: "minutos";
    readonly segundos: "segundos";
    readonly codigo_estancia: "codigo_estancia";
};
export type Temperatura_programadaScalarFieldEnum = (typeof Temperatura_programadaScalarFieldEnum)[keyof typeof Temperatura_programadaScalarFieldEnum];
export declare const LecturasScalarFieldEnum: {
    readonly id: "id";
    readonly temperatura_aula: "temperatura_aula";
    readonly humedad_aula: "humedad_aula";
    readonly fecha: "fecha";
    readonly horas: "horas";
    readonly minutos: "minutos";
    readonly segundos: "segundos";
    readonly fecha_hora: "fecha_hora";
    readonly codigo_estancia: "codigo_estancia";
};
export type LecturasScalarFieldEnum = (typeof LecturasScalarFieldEnum)[keyof typeof LecturasScalarFieldEnum];
export declare const Estados_radiadoresScalarFieldEnum: {
    readonly id: "id";
    readonly estado_radiadores: "estado_radiadores";
    readonly fecha: "fecha";
    readonly horas: "horas";
    readonly minutos: "minutos";
    readonly segundos: "segundos";
    readonly codigo_estancia: "codigo_estancia";
};
export type Estados_radiadoresScalarFieldEnum = (typeof Estados_radiadoresScalarFieldEnum)[keyof typeof Estados_radiadoresScalarFieldEnum];
export declare const Estados_calderaScalarFieldEnum: {
    readonly id: "id";
    readonly estado_caldera: "estado_caldera";
    readonly fecha: "fecha";
    readonly horas: "horas";
    readonly minutos: "minutos";
    readonly segundos: "segundos";
};
export type Estados_calderaScalarFieldEnum = (typeof Estados_calderaScalarFieldEnum)[keyof typeof Estados_calderaScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const rolesOrderByRelevanceFieldEnum: {
    readonly nombre: "nombre";
};
export type rolesOrderByRelevanceFieldEnum = (typeof rolesOrderByRelevanceFieldEnum)[keyof typeof rolesOrderByRelevanceFieldEnum];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const estanciasOrderByRelevanceFieldEnum: {
    readonly codigo_estancia: "codigo_estancia";
};
export type estanciasOrderByRelevanceFieldEnum = (typeof estanciasOrderByRelevanceFieldEnum)[keyof typeof estanciasOrderByRelevanceFieldEnum];
export declare const usuariosOrderByRelevanceFieldEnum: {
    readonly email: "email";
    readonly nombre: "nombre";
    readonly apellidos: "apellidos";
    readonly password: "password";
};
export type usuariosOrderByRelevanceFieldEnum = (typeof usuariosOrderByRelevanceFieldEnum)[keyof typeof usuariosOrderByRelevanceFieldEnum];
export declare const temperatura_programadaOrderByRelevanceFieldEnum: {
    readonly codigo_estancia: "codigo_estancia";
};
export type temperatura_programadaOrderByRelevanceFieldEnum = (typeof temperatura_programadaOrderByRelevanceFieldEnum)[keyof typeof temperatura_programadaOrderByRelevanceFieldEnum];
export declare const lecturasOrderByRelevanceFieldEnum: {
    readonly codigo_estancia: "codigo_estancia";
};
export type lecturasOrderByRelevanceFieldEnum = (typeof lecturasOrderByRelevanceFieldEnum)[keyof typeof lecturasOrderByRelevanceFieldEnum];
export declare const estados_radiadoresOrderByRelevanceFieldEnum: {
    readonly estado_radiadores: "estado_radiadores";
    readonly codigo_estancia: "codigo_estancia";
};
export type estados_radiadoresOrderByRelevanceFieldEnum = (typeof estados_radiadoresOrderByRelevanceFieldEnum)[keyof typeof estados_radiadoresOrderByRelevanceFieldEnum];
export declare const estados_calderaOrderByRelevanceFieldEnum: {
    readonly estado_caldera: "estado_caldera";
};
export type estados_calderaOrderByRelevanceFieldEnum = (typeof estados_calderaOrderByRelevanceFieldEnum)[keyof typeof estados_calderaOrderByRelevanceFieldEnum];
