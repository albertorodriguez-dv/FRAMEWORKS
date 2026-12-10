import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models";
import { type PrismaClient } from "./class";
export type * from '../models';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
export declare const prismaVersion: PrismaVersion;
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: runtime.DbNullClass;
export declare const JsonNull: runtime.JsonNullClass;
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> = [
    PrismaClientOptions
] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T extends object ? U extends object ? ((Without<T, U> & U) | (Without<U, T> & T)) & object : U : T;
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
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
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "roles" | "estancias" | "usuarios" | "temperatura_programada" | "lecturas" | "estados_radiadores" | "estados_caldera";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        roles: {
            payload: Prisma.$rolesPayload<ExtArgs>;
            fields: Prisma.rolesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.rolesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.rolesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolesPayload>;
                };
                findFirst: {
                    args: Prisma.rolesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.rolesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolesPayload>;
                };
                findMany: {
                    args: Prisma.rolesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolesPayload>[];
                };
                create: {
                    args: Prisma.rolesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolesPayload>;
                };
                createMany: {
                    args: Prisma.rolesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.rolesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolesPayload>;
                };
                update: {
                    args: Prisma.rolesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolesPayload>;
                };
                deleteMany: {
                    args: Prisma.rolesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.rolesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.rolesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rolesPayload>;
                };
                aggregate: {
                    args: Prisma.RolesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRoles>;
                };
                groupBy: {
                    args: Prisma.rolesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RolesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.rolesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RolesCountAggregateOutputType> | number;
                };
            };
        };
        estancias: {
            payload: Prisma.$estanciasPayload<ExtArgs>;
            fields: Prisma.estanciasFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.estanciasFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estanciasPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.estanciasFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estanciasPayload>;
                };
                findFirst: {
                    args: Prisma.estanciasFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estanciasPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.estanciasFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estanciasPayload>;
                };
                findMany: {
                    args: Prisma.estanciasFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estanciasPayload>[];
                };
                create: {
                    args: Prisma.estanciasCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estanciasPayload>;
                };
                createMany: {
                    args: Prisma.estanciasCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.estanciasDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estanciasPayload>;
                };
                update: {
                    args: Prisma.estanciasUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estanciasPayload>;
                };
                deleteMany: {
                    args: Prisma.estanciasDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.estanciasUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.estanciasUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estanciasPayload>;
                };
                aggregate: {
                    args: Prisma.EstanciasAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEstancias>;
                };
                groupBy: {
                    args: Prisma.estanciasGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EstanciasGroupByOutputType>[];
                };
                count: {
                    args: Prisma.estanciasCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EstanciasCountAggregateOutputType> | number;
                };
            };
        };
        usuarios: {
            payload: Prisma.$usuariosPayload<ExtArgs>;
            fields: Prisma.usuariosFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.usuariosFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuariosPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.usuariosFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuariosPayload>;
                };
                findFirst: {
                    args: Prisma.usuariosFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuariosPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.usuariosFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuariosPayload>;
                };
                findMany: {
                    args: Prisma.usuariosFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuariosPayload>[];
                };
                create: {
                    args: Prisma.usuariosCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuariosPayload>;
                };
                createMany: {
                    args: Prisma.usuariosCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.usuariosDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuariosPayload>;
                };
                update: {
                    args: Prisma.usuariosUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuariosPayload>;
                };
                deleteMany: {
                    args: Prisma.usuariosDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.usuariosUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.usuariosUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuariosPayload>;
                };
                aggregate: {
                    args: Prisma.UsuariosAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUsuarios>;
                };
                groupBy: {
                    args: Prisma.usuariosGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UsuariosGroupByOutputType>[];
                };
                count: {
                    args: Prisma.usuariosCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UsuariosCountAggregateOutputType> | number;
                };
            };
        };
        temperatura_programada: {
            payload: Prisma.$temperatura_programadaPayload<ExtArgs>;
            fields: Prisma.temperatura_programadaFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.temperatura_programadaFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$temperatura_programadaPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.temperatura_programadaFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$temperatura_programadaPayload>;
                };
                findFirst: {
                    args: Prisma.temperatura_programadaFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$temperatura_programadaPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.temperatura_programadaFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$temperatura_programadaPayload>;
                };
                findMany: {
                    args: Prisma.temperatura_programadaFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$temperatura_programadaPayload>[];
                };
                create: {
                    args: Prisma.temperatura_programadaCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$temperatura_programadaPayload>;
                };
                createMany: {
                    args: Prisma.temperatura_programadaCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.temperatura_programadaDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$temperatura_programadaPayload>;
                };
                update: {
                    args: Prisma.temperatura_programadaUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$temperatura_programadaPayload>;
                };
                deleteMany: {
                    args: Prisma.temperatura_programadaDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.temperatura_programadaUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.temperatura_programadaUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$temperatura_programadaPayload>;
                };
                aggregate: {
                    args: Prisma.Temperatura_programadaAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTemperatura_programada>;
                };
                groupBy: {
                    args: Prisma.temperatura_programadaGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Temperatura_programadaGroupByOutputType>[];
                };
                count: {
                    args: Prisma.temperatura_programadaCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Temperatura_programadaCountAggregateOutputType> | number;
                };
            };
        };
        lecturas: {
            payload: Prisma.$lecturasPayload<ExtArgs>;
            fields: Prisma.lecturasFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.lecturasFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lecturasPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.lecturasFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lecturasPayload>;
                };
                findFirst: {
                    args: Prisma.lecturasFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lecturasPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.lecturasFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lecturasPayload>;
                };
                findMany: {
                    args: Prisma.lecturasFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lecturasPayload>[];
                };
                create: {
                    args: Prisma.lecturasCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lecturasPayload>;
                };
                createMany: {
                    args: Prisma.lecturasCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.lecturasDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lecturasPayload>;
                };
                update: {
                    args: Prisma.lecturasUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lecturasPayload>;
                };
                deleteMany: {
                    args: Prisma.lecturasDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.lecturasUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.lecturasUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lecturasPayload>;
                };
                aggregate: {
                    args: Prisma.LecturasAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLecturas>;
                };
                groupBy: {
                    args: Prisma.lecturasGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LecturasGroupByOutputType>[];
                };
                count: {
                    args: Prisma.lecturasCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LecturasCountAggregateOutputType> | number;
                };
            };
        };
        estados_radiadores: {
            payload: Prisma.$estados_radiadoresPayload<ExtArgs>;
            fields: Prisma.estados_radiadoresFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.estados_radiadoresFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_radiadoresPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.estados_radiadoresFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_radiadoresPayload>;
                };
                findFirst: {
                    args: Prisma.estados_radiadoresFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_radiadoresPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.estados_radiadoresFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_radiadoresPayload>;
                };
                findMany: {
                    args: Prisma.estados_radiadoresFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_radiadoresPayload>[];
                };
                create: {
                    args: Prisma.estados_radiadoresCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_radiadoresPayload>;
                };
                createMany: {
                    args: Prisma.estados_radiadoresCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.estados_radiadoresDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_radiadoresPayload>;
                };
                update: {
                    args: Prisma.estados_radiadoresUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_radiadoresPayload>;
                };
                deleteMany: {
                    args: Prisma.estados_radiadoresDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.estados_radiadoresUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.estados_radiadoresUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_radiadoresPayload>;
                };
                aggregate: {
                    args: Prisma.Estados_radiadoresAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEstados_radiadores>;
                };
                groupBy: {
                    args: Prisma.estados_radiadoresGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Estados_radiadoresGroupByOutputType>[];
                };
                count: {
                    args: Prisma.estados_radiadoresCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Estados_radiadoresCountAggregateOutputType> | number;
                };
            };
        };
        estados_caldera: {
            payload: Prisma.$estados_calderaPayload<ExtArgs>;
            fields: Prisma.estados_calderaFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.estados_calderaFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_calderaPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.estados_calderaFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_calderaPayload>;
                };
                findFirst: {
                    args: Prisma.estados_calderaFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_calderaPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.estados_calderaFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_calderaPayload>;
                };
                findMany: {
                    args: Prisma.estados_calderaFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_calderaPayload>[];
                };
                create: {
                    args: Prisma.estados_calderaCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_calderaPayload>;
                };
                createMany: {
                    args: Prisma.estados_calderaCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.estados_calderaDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_calderaPayload>;
                };
                update: {
                    args: Prisma.estados_calderaUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_calderaPayload>;
                };
                deleteMany: {
                    args: Prisma.estados_calderaDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.estados_calderaUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.estados_calderaUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estados_calderaPayload>;
                };
                aggregate: {
                    args: Prisma.Estados_calderaAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEstados_caldera>;
                };
                groupBy: {
                    args: Prisma.estados_calderaGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Estados_calderaGroupByOutputType>[];
                };
                count: {
                    args: Prisma.estados_calderaCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Estados_calderaCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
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
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>;
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export interface PrismaClientBaseOptions {
    errorFormat?: ErrorFormat;
    log?: (LogLevel | LogDefinition)[];
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    omit?: GlobalOmitConfig;
    comments?: runtime.SqlCommenterPlugin[];
    queryPlanCacheMaxSize?: number;
}
export interface PrismaClientOptionsWithAccelerateUrl extends PrismaClientBaseOptions {
    accelerateUrl: string;
    adapter?: never;
}
export interface PrismaClientOptionsWithAdapter extends PrismaClientBaseOptions {
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
}
export type PrismaClientOptions = PrismaClientOptionsWithAccelerateUrl | PrismaClientOptionsWithAdapter;
export type GlobalOmitConfig = {
    roles?: Prisma.rolesOmit;
    estancias?: Prisma.estanciasOmit;
    usuarios?: Prisma.usuariosOmit;
    temperatura_programada?: Prisma.temperatura_programadaOmit;
    lecturas?: Prisma.lecturasOmit;
    estados_radiadores?: Prisma.estados_radiadoresOmit;
    estados_caldera?: Prisma.estados_calderaOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
