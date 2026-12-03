import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type estanciasModel = runtime.Types.Result.DefaultSelection<Prisma.$estanciasPayload>;
export type AggregateEstancias = {
    _count: EstanciasCountAggregateOutputType | null;
    _avg: EstanciasAvgAggregateOutputType | null;
    _sum: EstanciasSumAggregateOutputType | null;
    _min: EstanciasMinAggregateOutputType | null;
    _max: EstanciasMaxAggregateOutputType | null;
};
export type EstanciasAvgAggregateOutputType = {
    metros: number | null;
    n_radiadores: number | null;
};
export type EstanciasSumAggregateOutputType = {
    metros: number | null;
    n_radiadores: number | null;
};
export type EstanciasMinAggregateOutputType = {
    codigo_estancia: string | null;
    metros: number | null;
    n_radiadores: number | null;
};
export type EstanciasMaxAggregateOutputType = {
    codigo_estancia: string | null;
    metros: number | null;
    n_radiadores: number | null;
};
export type EstanciasCountAggregateOutputType = {
    codigo_estancia: number;
    metros: number;
    n_radiadores: number;
    _all: number;
};
export type EstanciasAvgAggregateInputType = {
    metros?: true;
    n_radiadores?: true;
};
export type EstanciasSumAggregateInputType = {
    metros?: true;
    n_radiadores?: true;
};
export type EstanciasMinAggregateInputType = {
    codigo_estancia?: true;
    metros?: true;
    n_radiadores?: true;
};
export type EstanciasMaxAggregateInputType = {
    codigo_estancia?: true;
    metros?: true;
    n_radiadores?: true;
};
export type EstanciasCountAggregateInputType = {
    codigo_estancia?: true;
    metros?: true;
    n_radiadores?: true;
    _all?: true;
};
export type EstanciasAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.estanciasWhereInput;
    orderBy?: Prisma.estanciasOrderByWithRelationInput | Prisma.estanciasOrderByWithRelationInput[];
    cursor?: Prisma.estanciasWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | EstanciasCountAggregateInputType;
    _avg?: EstanciasAvgAggregateInputType;
    _sum?: EstanciasSumAggregateInputType;
    _min?: EstanciasMinAggregateInputType;
    _max?: EstanciasMaxAggregateInputType;
};
export type GetEstanciasAggregateType<T extends EstanciasAggregateArgs> = {
    [P in keyof T & keyof AggregateEstancias]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEstancias[P]> : Prisma.GetScalarType<T[P], AggregateEstancias[P]>;
};
export type estanciasGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.estanciasWhereInput;
    orderBy?: Prisma.estanciasOrderByWithAggregationInput | Prisma.estanciasOrderByWithAggregationInput[];
    by: Prisma.EstanciasScalarFieldEnum[] | Prisma.EstanciasScalarFieldEnum;
    having?: Prisma.estanciasScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EstanciasCountAggregateInputType | true;
    _avg?: EstanciasAvgAggregateInputType;
    _sum?: EstanciasSumAggregateInputType;
    _min?: EstanciasMinAggregateInputType;
    _max?: EstanciasMaxAggregateInputType;
};
export type EstanciasGroupByOutputType = {
    codigo_estancia: string;
    metros: number | null;
    n_radiadores: number | null;
    _count: EstanciasCountAggregateOutputType | null;
    _avg: EstanciasAvgAggregateOutputType | null;
    _sum: EstanciasSumAggregateOutputType | null;
    _min: EstanciasMinAggregateOutputType | null;
    _max: EstanciasMaxAggregateOutputType | null;
};
export type GetEstanciasGroupByPayload<T extends estanciasGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EstanciasGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EstanciasGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EstanciasGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EstanciasGroupByOutputType[P]>;
}>>;
export type estanciasWhereInput = {
    AND?: Prisma.estanciasWhereInput | Prisma.estanciasWhereInput[];
    OR?: Prisma.estanciasWhereInput[];
    NOT?: Prisma.estanciasWhereInput | Prisma.estanciasWhereInput[];
    codigo_estancia?: Prisma.StringFilter<"estancias"> | string;
    metros?: Prisma.IntNullableFilter<"estancias"> | number | null;
    n_radiadores?: Prisma.IntNullableFilter<"estancias"> | number | null;
    estados_radiadores?: Prisma.Estados_radiadoresListRelationFilter;
    lecturas?: Prisma.LecturasListRelationFilter;
    temperatura_programada?: Prisma.Temperatura_programadaListRelationFilter;
};
export type estanciasOrderByWithRelationInput = {
    codigo_estancia?: Prisma.SortOrder;
    metros?: Prisma.SortOrderInput | Prisma.SortOrder;
    n_radiadores?: Prisma.SortOrderInput | Prisma.SortOrder;
    estados_radiadores?: Prisma.estados_radiadoresOrderByRelationAggregateInput;
    lecturas?: Prisma.lecturasOrderByRelationAggregateInput;
    temperatura_programada?: Prisma.temperatura_programadaOrderByRelationAggregateInput;
    _relevance?: Prisma.estanciasOrderByRelevanceInput;
};
export type estanciasWhereUniqueInput = Prisma.AtLeast<{
    codigo_estancia?: string;
    AND?: Prisma.estanciasWhereInput | Prisma.estanciasWhereInput[];
    OR?: Prisma.estanciasWhereInput[];
    NOT?: Prisma.estanciasWhereInput | Prisma.estanciasWhereInput[];
    metros?: Prisma.IntNullableFilter<"estancias"> | number | null;
    n_radiadores?: Prisma.IntNullableFilter<"estancias"> | number | null;
    estados_radiadores?: Prisma.Estados_radiadoresListRelationFilter;
    lecturas?: Prisma.LecturasListRelationFilter;
    temperatura_programada?: Prisma.Temperatura_programadaListRelationFilter;
}, "codigo_estancia">;
export type estanciasOrderByWithAggregationInput = {
    codigo_estancia?: Prisma.SortOrder;
    metros?: Prisma.SortOrderInput | Prisma.SortOrder;
    n_radiadores?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.estanciasCountOrderByAggregateInput;
    _avg?: Prisma.estanciasAvgOrderByAggregateInput;
    _max?: Prisma.estanciasMaxOrderByAggregateInput;
    _min?: Prisma.estanciasMinOrderByAggregateInput;
    _sum?: Prisma.estanciasSumOrderByAggregateInput;
};
export type estanciasScalarWhereWithAggregatesInput = {
    AND?: Prisma.estanciasScalarWhereWithAggregatesInput | Prisma.estanciasScalarWhereWithAggregatesInput[];
    OR?: Prisma.estanciasScalarWhereWithAggregatesInput[];
    NOT?: Prisma.estanciasScalarWhereWithAggregatesInput | Prisma.estanciasScalarWhereWithAggregatesInput[];
    codigo_estancia?: Prisma.StringWithAggregatesFilter<"estancias"> | string;
    metros?: Prisma.IntNullableWithAggregatesFilter<"estancias"> | number | null;
    n_radiadores?: Prisma.IntNullableWithAggregatesFilter<"estancias"> | number | null;
};
export type estanciasCreateInput = {
    codigo_estancia: string;
    metros?: number | null;
    n_radiadores?: number | null;
    estados_radiadores?: Prisma.estados_radiadoresCreateNestedManyWithoutEstanciasInput;
    lecturas?: Prisma.lecturasCreateNestedManyWithoutEstanciasInput;
    temperatura_programada?: Prisma.temperatura_programadaCreateNestedManyWithoutEstanciasInput;
};
export type estanciasUncheckedCreateInput = {
    codigo_estancia: string;
    metros?: number | null;
    n_radiadores?: number | null;
    estados_radiadores?: Prisma.estados_radiadoresUncheckedCreateNestedManyWithoutEstanciasInput;
    lecturas?: Prisma.lecturasUncheckedCreateNestedManyWithoutEstanciasInput;
    temperatura_programada?: Prisma.temperatura_programadaUncheckedCreateNestedManyWithoutEstanciasInput;
};
export type estanciasUpdateInput = {
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
    metros?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    n_radiadores?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    estados_radiadores?: Prisma.estados_radiadoresUpdateManyWithoutEstanciasNestedInput;
    lecturas?: Prisma.lecturasUpdateManyWithoutEstanciasNestedInput;
    temperatura_programada?: Prisma.temperatura_programadaUpdateManyWithoutEstanciasNestedInput;
};
export type estanciasUncheckedUpdateInput = {
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
    metros?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    n_radiadores?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    estados_radiadores?: Prisma.estados_radiadoresUncheckedUpdateManyWithoutEstanciasNestedInput;
    lecturas?: Prisma.lecturasUncheckedUpdateManyWithoutEstanciasNestedInput;
    temperatura_programada?: Prisma.temperatura_programadaUncheckedUpdateManyWithoutEstanciasNestedInput;
};
export type estanciasCreateManyInput = {
    codigo_estancia: string;
    metros?: number | null;
    n_radiadores?: number | null;
};
export type estanciasUpdateManyMutationInput = {
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
    metros?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    n_radiadores?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type estanciasUncheckedUpdateManyInput = {
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
    metros?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    n_radiadores?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type estanciasOrderByRelevanceInput = {
    fields: Prisma.estanciasOrderByRelevanceFieldEnum | Prisma.estanciasOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type estanciasCountOrderByAggregateInput = {
    codigo_estancia?: Prisma.SortOrder;
    metros?: Prisma.SortOrder;
    n_radiadores?: Prisma.SortOrder;
};
export type estanciasAvgOrderByAggregateInput = {
    metros?: Prisma.SortOrder;
    n_radiadores?: Prisma.SortOrder;
};
export type estanciasMaxOrderByAggregateInput = {
    codigo_estancia?: Prisma.SortOrder;
    metros?: Prisma.SortOrder;
    n_radiadores?: Prisma.SortOrder;
};
export type estanciasMinOrderByAggregateInput = {
    codigo_estancia?: Prisma.SortOrder;
    metros?: Prisma.SortOrder;
    n_radiadores?: Prisma.SortOrder;
};
export type estanciasSumOrderByAggregateInput = {
    metros?: Prisma.SortOrder;
    n_radiadores?: Prisma.SortOrder;
};
export type EstanciasScalarRelationFilter = {
    is?: Prisma.estanciasWhereInput;
    isNot?: Prisma.estanciasWhereInput;
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type estanciasCreateNestedOneWithoutTemperatura_programadaInput = {
    create?: Prisma.XOR<Prisma.estanciasCreateWithoutTemperatura_programadaInput, Prisma.estanciasUncheckedCreateWithoutTemperatura_programadaInput>;
    connectOrCreate?: Prisma.estanciasCreateOrConnectWithoutTemperatura_programadaInput;
    connect?: Prisma.estanciasWhereUniqueInput;
};
export type estanciasUpdateOneRequiredWithoutTemperatura_programadaNestedInput = {
    create?: Prisma.XOR<Prisma.estanciasCreateWithoutTemperatura_programadaInput, Prisma.estanciasUncheckedCreateWithoutTemperatura_programadaInput>;
    connectOrCreate?: Prisma.estanciasCreateOrConnectWithoutTemperatura_programadaInput;
    upsert?: Prisma.estanciasUpsertWithoutTemperatura_programadaInput;
    connect?: Prisma.estanciasWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.estanciasUpdateToOneWithWhereWithoutTemperatura_programadaInput, Prisma.estanciasUpdateWithoutTemperatura_programadaInput>, Prisma.estanciasUncheckedUpdateWithoutTemperatura_programadaInput>;
};
export type estanciasCreateNestedOneWithoutLecturasInput = {
    create?: Prisma.XOR<Prisma.estanciasCreateWithoutLecturasInput, Prisma.estanciasUncheckedCreateWithoutLecturasInput>;
    connectOrCreate?: Prisma.estanciasCreateOrConnectWithoutLecturasInput;
    connect?: Prisma.estanciasWhereUniqueInput;
};
export type estanciasUpdateOneRequiredWithoutLecturasNestedInput = {
    create?: Prisma.XOR<Prisma.estanciasCreateWithoutLecturasInput, Prisma.estanciasUncheckedCreateWithoutLecturasInput>;
    connectOrCreate?: Prisma.estanciasCreateOrConnectWithoutLecturasInput;
    upsert?: Prisma.estanciasUpsertWithoutLecturasInput;
    connect?: Prisma.estanciasWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.estanciasUpdateToOneWithWhereWithoutLecturasInput, Prisma.estanciasUpdateWithoutLecturasInput>, Prisma.estanciasUncheckedUpdateWithoutLecturasInput>;
};
export type estanciasCreateNestedOneWithoutEstados_radiadoresInput = {
    create?: Prisma.XOR<Prisma.estanciasCreateWithoutEstados_radiadoresInput, Prisma.estanciasUncheckedCreateWithoutEstados_radiadoresInput>;
    connectOrCreate?: Prisma.estanciasCreateOrConnectWithoutEstados_radiadoresInput;
    connect?: Prisma.estanciasWhereUniqueInput;
};
export type estanciasUpdateOneRequiredWithoutEstados_radiadoresNestedInput = {
    create?: Prisma.XOR<Prisma.estanciasCreateWithoutEstados_radiadoresInput, Prisma.estanciasUncheckedCreateWithoutEstados_radiadoresInput>;
    connectOrCreate?: Prisma.estanciasCreateOrConnectWithoutEstados_radiadoresInput;
    upsert?: Prisma.estanciasUpsertWithoutEstados_radiadoresInput;
    connect?: Prisma.estanciasWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.estanciasUpdateToOneWithWhereWithoutEstados_radiadoresInput, Prisma.estanciasUpdateWithoutEstados_radiadoresInput>, Prisma.estanciasUncheckedUpdateWithoutEstados_radiadoresInput>;
};
export type estanciasCreateWithoutTemperatura_programadaInput = {
    codigo_estancia: string;
    metros?: number | null;
    n_radiadores?: number | null;
    estados_radiadores?: Prisma.estados_radiadoresCreateNestedManyWithoutEstanciasInput;
    lecturas?: Prisma.lecturasCreateNestedManyWithoutEstanciasInput;
};
export type estanciasUncheckedCreateWithoutTemperatura_programadaInput = {
    codigo_estancia: string;
    metros?: number | null;
    n_radiadores?: number | null;
    estados_radiadores?: Prisma.estados_radiadoresUncheckedCreateNestedManyWithoutEstanciasInput;
    lecturas?: Prisma.lecturasUncheckedCreateNestedManyWithoutEstanciasInput;
};
export type estanciasCreateOrConnectWithoutTemperatura_programadaInput = {
    where: Prisma.estanciasWhereUniqueInput;
    create: Prisma.XOR<Prisma.estanciasCreateWithoutTemperatura_programadaInput, Prisma.estanciasUncheckedCreateWithoutTemperatura_programadaInput>;
};
export type estanciasUpsertWithoutTemperatura_programadaInput = {
    update: Prisma.XOR<Prisma.estanciasUpdateWithoutTemperatura_programadaInput, Prisma.estanciasUncheckedUpdateWithoutTemperatura_programadaInput>;
    create: Prisma.XOR<Prisma.estanciasCreateWithoutTemperatura_programadaInput, Prisma.estanciasUncheckedCreateWithoutTemperatura_programadaInput>;
    where?: Prisma.estanciasWhereInput;
};
export type estanciasUpdateToOneWithWhereWithoutTemperatura_programadaInput = {
    where?: Prisma.estanciasWhereInput;
    data: Prisma.XOR<Prisma.estanciasUpdateWithoutTemperatura_programadaInput, Prisma.estanciasUncheckedUpdateWithoutTemperatura_programadaInput>;
};
export type estanciasUpdateWithoutTemperatura_programadaInput = {
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
    metros?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    n_radiadores?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    estados_radiadores?: Prisma.estados_radiadoresUpdateManyWithoutEstanciasNestedInput;
    lecturas?: Prisma.lecturasUpdateManyWithoutEstanciasNestedInput;
};
export type estanciasUncheckedUpdateWithoutTemperatura_programadaInput = {
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
    metros?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    n_radiadores?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    estados_radiadores?: Prisma.estados_radiadoresUncheckedUpdateManyWithoutEstanciasNestedInput;
    lecturas?: Prisma.lecturasUncheckedUpdateManyWithoutEstanciasNestedInput;
};
export type estanciasCreateWithoutLecturasInput = {
    codigo_estancia: string;
    metros?: number | null;
    n_radiadores?: number | null;
    estados_radiadores?: Prisma.estados_radiadoresCreateNestedManyWithoutEstanciasInput;
    temperatura_programada?: Prisma.temperatura_programadaCreateNestedManyWithoutEstanciasInput;
};
export type estanciasUncheckedCreateWithoutLecturasInput = {
    codigo_estancia: string;
    metros?: number | null;
    n_radiadores?: number | null;
    estados_radiadores?: Prisma.estados_radiadoresUncheckedCreateNestedManyWithoutEstanciasInput;
    temperatura_programada?: Prisma.temperatura_programadaUncheckedCreateNestedManyWithoutEstanciasInput;
};
export type estanciasCreateOrConnectWithoutLecturasInput = {
    where: Prisma.estanciasWhereUniqueInput;
    create: Prisma.XOR<Prisma.estanciasCreateWithoutLecturasInput, Prisma.estanciasUncheckedCreateWithoutLecturasInput>;
};
export type estanciasUpsertWithoutLecturasInput = {
    update: Prisma.XOR<Prisma.estanciasUpdateWithoutLecturasInput, Prisma.estanciasUncheckedUpdateWithoutLecturasInput>;
    create: Prisma.XOR<Prisma.estanciasCreateWithoutLecturasInput, Prisma.estanciasUncheckedCreateWithoutLecturasInput>;
    where?: Prisma.estanciasWhereInput;
};
export type estanciasUpdateToOneWithWhereWithoutLecturasInput = {
    where?: Prisma.estanciasWhereInput;
    data: Prisma.XOR<Prisma.estanciasUpdateWithoutLecturasInput, Prisma.estanciasUncheckedUpdateWithoutLecturasInput>;
};
export type estanciasUpdateWithoutLecturasInput = {
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
    metros?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    n_radiadores?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    estados_radiadores?: Prisma.estados_radiadoresUpdateManyWithoutEstanciasNestedInput;
    temperatura_programada?: Prisma.temperatura_programadaUpdateManyWithoutEstanciasNestedInput;
};
export type estanciasUncheckedUpdateWithoutLecturasInput = {
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
    metros?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    n_radiadores?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    estados_radiadores?: Prisma.estados_radiadoresUncheckedUpdateManyWithoutEstanciasNestedInput;
    temperatura_programada?: Prisma.temperatura_programadaUncheckedUpdateManyWithoutEstanciasNestedInput;
};
export type estanciasCreateWithoutEstados_radiadoresInput = {
    codigo_estancia: string;
    metros?: number | null;
    n_radiadores?: number | null;
    lecturas?: Prisma.lecturasCreateNestedManyWithoutEstanciasInput;
    temperatura_programada?: Prisma.temperatura_programadaCreateNestedManyWithoutEstanciasInput;
};
export type estanciasUncheckedCreateWithoutEstados_radiadoresInput = {
    codigo_estancia: string;
    metros?: number | null;
    n_radiadores?: number | null;
    lecturas?: Prisma.lecturasUncheckedCreateNestedManyWithoutEstanciasInput;
    temperatura_programada?: Prisma.temperatura_programadaUncheckedCreateNestedManyWithoutEstanciasInput;
};
export type estanciasCreateOrConnectWithoutEstados_radiadoresInput = {
    where: Prisma.estanciasWhereUniqueInput;
    create: Prisma.XOR<Prisma.estanciasCreateWithoutEstados_radiadoresInput, Prisma.estanciasUncheckedCreateWithoutEstados_radiadoresInput>;
};
export type estanciasUpsertWithoutEstados_radiadoresInput = {
    update: Prisma.XOR<Prisma.estanciasUpdateWithoutEstados_radiadoresInput, Prisma.estanciasUncheckedUpdateWithoutEstados_radiadoresInput>;
    create: Prisma.XOR<Prisma.estanciasCreateWithoutEstados_radiadoresInput, Prisma.estanciasUncheckedCreateWithoutEstados_radiadoresInput>;
    where?: Prisma.estanciasWhereInput;
};
export type estanciasUpdateToOneWithWhereWithoutEstados_radiadoresInput = {
    where?: Prisma.estanciasWhereInput;
    data: Prisma.XOR<Prisma.estanciasUpdateWithoutEstados_radiadoresInput, Prisma.estanciasUncheckedUpdateWithoutEstados_radiadoresInput>;
};
export type estanciasUpdateWithoutEstados_radiadoresInput = {
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
    metros?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    n_radiadores?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    lecturas?: Prisma.lecturasUpdateManyWithoutEstanciasNestedInput;
    temperatura_programada?: Prisma.temperatura_programadaUpdateManyWithoutEstanciasNestedInput;
};
export type estanciasUncheckedUpdateWithoutEstados_radiadoresInput = {
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
    metros?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    n_radiadores?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    lecturas?: Prisma.lecturasUncheckedUpdateManyWithoutEstanciasNestedInput;
    temperatura_programada?: Prisma.temperatura_programadaUncheckedUpdateManyWithoutEstanciasNestedInput;
};
export type EstanciasCountOutputType = {
    estados_radiadores: number;
    lecturas: number;
    temperatura_programada: number;
};
export type EstanciasCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    estados_radiadores?: boolean | EstanciasCountOutputTypeCountEstados_radiadoresArgs;
    lecturas?: boolean | EstanciasCountOutputTypeCountLecturasArgs;
    temperatura_programada?: boolean | EstanciasCountOutputTypeCountTemperatura_programadaArgs;
};
export type EstanciasCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EstanciasCountOutputTypeSelect<ExtArgs> | null;
};
export type EstanciasCountOutputTypeCountEstados_radiadoresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.estados_radiadoresWhereInput;
};
export type EstanciasCountOutputTypeCountLecturasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.lecturasWhereInput;
};
export type EstanciasCountOutputTypeCountTemperatura_programadaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.temperatura_programadaWhereInput;
};
export type estanciasSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    codigo_estancia?: boolean;
    metros?: boolean;
    n_radiadores?: boolean;
    estados_radiadores?: boolean | Prisma.estancias$estados_radiadoresArgs<ExtArgs>;
    lecturas?: boolean | Prisma.estancias$lecturasArgs<ExtArgs>;
    temperatura_programada?: boolean | Prisma.estancias$temperatura_programadaArgs<ExtArgs>;
    _count?: boolean | Prisma.EstanciasCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["estancias"]>;
export type estanciasSelectScalar = {
    codigo_estancia?: boolean;
    metros?: boolean;
    n_radiadores?: boolean;
};
export type estanciasOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"codigo_estancia" | "metros" | "n_radiadores", ExtArgs["result"]["estancias"]>;
export type estanciasInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    estados_radiadores?: boolean | Prisma.estancias$estados_radiadoresArgs<ExtArgs>;
    lecturas?: boolean | Prisma.estancias$lecturasArgs<ExtArgs>;
    temperatura_programada?: boolean | Prisma.estancias$temperatura_programadaArgs<ExtArgs>;
    _count?: boolean | Prisma.EstanciasCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $estanciasPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "estancias";
    objects: {
        estados_radiadores: Prisma.$estados_radiadoresPayload<ExtArgs>[];
        lecturas: Prisma.$lecturasPayload<ExtArgs>[];
        temperatura_programada: Prisma.$temperatura_programadaPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        codigo_estancia: string;
        metros: number | null;
        n_radiadores: number | null;
    }, ExtArgs["result"]["estancias"]>;
    composites: {};
};
export type estanciasGetPayload<S extends boolean | null | undefined | estanciasDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$estanciasPayload, S>;
export type estanciasCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<estanciasFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EstanciasCountAggregateInputType | true;
};
export interface estanciasDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['estancias'];
        meta: {
            name: 'estancias';
        };
    };
    findUnique<T extends estanciasFindUniqueArgs>(args: Prisma.SelectSubset<T, estanciasFindUniqueArgs<ExtArgs>>): Prisma.Prisma__estanciasClient<runtime.Types.Result.GetResult<Prisma.$estanciasPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends estanciasFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, estanciasFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__estanciasClient<runtime.Types.Result.GetResult<Prisma.$estanciasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends estanciasFindFirstArgs>(args?: Prisma.SelectSubset<T, estanciasFindFirstArgs<ExtArgs>>): Prisma.Prisma__estanciasClient<runtime.Types.Result.GetResult<Prisma.$estanciasPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends estanciasFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, estanciasFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__estanciasClient<runtime.Types.Result.GetResult<Prisma.$estanciasPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends estanciasFindManyArgs>(args?: Prisma.SelectSubset<T, estanciasFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$estanciasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends estanciasCreateArgs>(args: Prisma.SelectSubset<T, estanciasCreateArgs<ExtArgs>>): Prisma.Prisma__estanciasClient<runtime.Types.Result.GetResult<Prisma.$estanciasPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends estanciasCreateManyArgs>(args?: Prisma.SelectSubset<T, estanciasCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends estanciasDeleteArgs>(args: Prisma.SelectSubset<T, estanciasDeleteArgs<ExtArgs>>): Prisma.Prisma__estanciasClient<runtime.Types.Result.GetResult<Prisma.$estanciasPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends estanciasUpdateArgs>(args: Prisma.SelectSubset<T, estanciasUpdateArgs<ExtArgs>>): Prisma.Prisma__estanciasClient<runtime.Types.Result.GetResult<Prisma.$estanciasPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends estanciasDeleteManyArgs>(args?: Prisma.SelectSubset<T, estanciasDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends estanciasUpdateManyArgs>(args: Prisma.SelectSubset<T, estanciasUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends estanciasUpsertArgs>(args: Prisma.SelectSubset<T, estanciasUpsertArgs<ExtArgs>>): Prisma.Prisma__estanciasClient<runtime.Types.Result.GetResult<Prisma.$estanciasPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends estanciasCountArgs>(args?: Prisma.Subset<T, estanciasCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EstanciasCountAggregateOutputType> : number>;
    aggregate<T extends EstanciasAggregateArgs>(args: Prisma.Subset<T, EstanciasAggregateArgs>): Prisma.PrismaPromise<GetEstanciasAggregateType<T>>;
    groupBy<T extends estanciasGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: estanciasGroupByArgs['orderBy'];
    } : {
        orderBy?: estanciasGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, estanciasGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEstanciasGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: estanciasFieldRefs;
}
export interface Prisma__estanciasClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    estados_radiadores<T extends Prisma.estancias$estados_radiadoresArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.estancias$estados_radiadoresArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$estados_radiadoresPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    lecturas<T extends Prisma.estancias$lecturasArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.estancias$lecturasArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$lecturasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    temperatura_programada<T extends Prisma.estancias$temperatura_programadaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.estancias$temperatura_programadaArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$temperatura_programadaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface estanciasFieldRefs {
    readonly codigo_estancia: Prisma.FieldRef<"estancias", 'String'>;
    readonly metros: Prisma.FieldRef<"estancias", 'Int'>;
    readonly n_radiadores: Prisma.FieldRef<"estancias", 'Int'>;
}
export type estanciasFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estanciasSelect<ExtArgs> | null;
    omit?: Prisma.estanciasOmit<ExtArgs> | null;
    include?: Prisma.estanciasInclude<ExtArgs> | null;
    where: Prisma.estanciasWhereUniqueInput;
};
export type estanciasFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estanciasSelect<ExtArgs> | null;
    omit?: Prisma.estanciasOmit<ExtArgs> | null;
    include?: Prisma.estanciasInclude<ExtArgs> | null;
    where: Prisma.estanciasWhereUniqueInput;
};
export type estanciasFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estanciasSelect<ExtArgs> | null;
    omit?: Prisma.estanciasOmit<ExtArgs> | null;
    include?: Prisma.estanciasInclude<ExtArgs> | null;
    where?: Prisma.estanciasWhereInput;
    orderBy?: Prisma.estanciasOrderByWithRelationInput | Prisma.estanciasOrderByWithRelationInput[];
    cursor?: Prisma.estanciasWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EstanciasScalarFieldEnum | Prisma.EstanciasScalarFieldEnum[];
};
export type estanciasFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estanciasSelect<ExtArgs> | null;
    omit?: Prisma.estanciasOmit<ExtArgs> | null;
    include?: Prisma.estanciasInclude<ExtArgs> | null;
    where?: Prisma.estanciasWhereInput;
    orderBy?: Prisma.estanciasOrderByWithRelationInput | Prisma.estanciasOrderByWithRelationInput[];
    cursor?: Prisma.estanciasWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EstanciasScalarFieldEnum | Prisma.EstanciasScalarFieldEnum[];
};
export type estanciasFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estanciasSelect<ExtArgs> | null;
    omit?: Prisma.estanciasOmit<ExtArgs> | null;
    include?: Prisma.estanciasInclude<ExtArgs> | null;
    where?: Prisma.estanciasWhereInput;
    orderBy?: Prisma.estanciasOrderByWithRelationInput | Prisma.estanciasOrderByWithRelationInput[];
    cursor?: Prisma.estanciasWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EstanciasScalarFieldEnum | Prisma.EstanciasScalarFieldEnum[];
};
export type estanciasCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estanciasSelect<ExtArgs> | null;
    omit?: Prisma.estanciasOmit<ExtArgs> | null;
    include?: Prisma.estanciasInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.estanciasCreateInput, Prisma.estanciasUncheckedCreateInput>;
};
export type estanciasCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.estanciasCreateManyInput | Prisma.estanciasCreateManyInput[];
    skipDuplicates?: boolean;
};
export type estanciasUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estanciasSelect<ExtArgs> | null;
    omit?: Prisma.estanciasOmit<ExtArgs> | null;
    include?: Prisma.estanciasInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.estanciasUpdateInput, Prisma.estanciasUncheckedUpdateInput>;
    where: Prisma.estanciasWhereUniqueInput;
};
export type estanciasUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.estanciasUpdateManyMutationInput, Prisma.estanciasUncheckedUpdateManyInput>;
    where?: Prisma.estanciasWhereInput;
    limit?: number;
};
export type estanciasUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estanciasSelect<ExtArgs> | null;
    omit?: Prisma.estanciasOmit<ExtArgs> | null;
    include?: Prisma.estanciasInclude<ExtArgs> | null;
    where: Prisma.estanciasWhereUniqueInput;
    create: Prisma.XOR<Prisma.estanciasCreateInput, Prisma.estanciasUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.estanciasUpdateInput, Prisma.estanciasUncheckedUpdateInput>;
};
export type estanciasDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estanciasSelect<ExtArgs> | null;
    omit?: Prisma.estanciasOmit<ExtArgs> | null;
    include?: Prisma.estanciasInclude<ExtArgs> | null;
    where: Prisma.estanciasWhereUniqueInput;
};
export type estanciasDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.estanciasWhereInput;
    limit?: number;
};
export type estancias$estados_radiadoresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_radiadoresSelect<ExtArgs> | null;
    omit?: Prisma.estados_radiadoresOmit<ExtArgs> | null;
    include?: Prisma.estados_radiadoresInclude<ExtArgs> | null;
    where?: Prisma.estados_radiadoresWhereInput;
    orderBy?: Prisma.estados_radiadoresOrderByWithRelationInput | Prisma.estados_radiadoresOrderByWithRelationInput[];
    cursor?: Prisma.estados_radiadoresWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Estados_radiadoresScalarFieldEnum | Prisma.Estados_radiadoresScalarFieldEnum[];
};
export type estancias$lecturasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.lecturasSelect<ExtArgs> | null;
    omit?: Prisma.lecturasOmit<ExtArgs> | null;
    include?: Prisma.lecturasInclude<ExtArgs> | null;
    where?: Prisma.lecturasWhereInput;
    orderBy?: Prisma.lecturasOrderByWithRelationInput | Prisma.lecturasOrderByWithRelationInput[];
    cursor?: Prisma.lecturasWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LecturasScalarFieldEnum | Prisma.LecturasScalarFieldEnum[];
};
export type estancias$temperatura_programadaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.temperatura_programadaSelect<ExtArgs> | null;
    omit?: Prisma.temperatura_programadaOmit<ExtArgs> | null;
    include?: Prisma.temperatura_programadaInclude<ExtArgs> | null;
    where?: Prisma.temperatura_programadaWhereInput;
    orderBy?: Prisma.temperatura_programadaOrderByWithRelationInput | Prisma.temperatura_programadaOrderByWithRelationInput[];
    cursor?: Prisma.temperatura_programadaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Temperatura_programadaScalarFieldEnum | Prisma.Temperatura_programadaScalarFieldEnum[];
};
export type estanciasDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estanciasSelect<ExtArgs> | null;
    omit?: Prisma.estanciasOmit<ExtArgs> | null;
    include?: Prisma.estanciasInclude<ExtArgs> | null;
};
