import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type estados_radiadoresModel = runtime.Types.Result.DefaultSelection<Prisma.$estados_radiadoresPayload>;
export type AggregateEstados_radiadores = {
    _count: Estados_radiadoresCountAggregateOutputType | null;
    _avg: Estados_radiadoresAvgAggregateOutputType | null;
    _sum: Estados_radiadoresSumAggregateOutputType | null;
    _min: Estados_radiadoresMinAggregateOutputType | null;
    _max: Estados_radiadoresMaxAggregateOutputType | null;
};
export type Estados_radiadoresAvgAggregateOutputType = {
    id: number | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
};
export type Estados_radiadoresSumAggregateOutputType = {
    id: number | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
};
export type Estados_radiadoresMinAggregateOutputType = {
    id: number | null;
    estado_radiadores: string | null;
    fecha: Date | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
    codigo_estancia: string | null;
};
export type Estados_radiadoresMaxAggregateOutputType = {
    id: number | null;
    estado_radiadores: string | null;
    fecha: Date | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
    codigo_estancia: string | null;
};
export type Estados_radiadoresCountAggregateOutputType = {
    id: number;
    estado_radiadores: number;
    fecha: number;
    horas: number;
    minutos: number;
    segundos: number;
    codigo_estancia: number;
    _all: number;
};
export type Estados_radiadoresAvgAggregateInputType = {
    id?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
};
export type Estados_radiadoresSumAggregateInputType = {
    id?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
};
export type Estados_radiadoresMinAggregateInputType = {
    id?: true;
    estado_radiadores?: true;
    fecha?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
    codigo_estancia?: true;
};
export type Estados_radiadoresMaxAggregateInputType = {
    id?: true;
    estado_radiadores?: true;
    fecha?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
    codigo_estancia?: true;
};
export type Estados_radiadoresCountAggregateInputType = {
    id?: true;
    estado_radiadores?: true;
    fecha?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
    codigo_estancia?: true;
    _all?: true;
};
export type Estados_radiadoresAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.estados_radiadoresWhereInput;
    orderBy?: Prisma.estados_radiadoresOrderByWithRelationInput | Prisma.estados_radiadoresOrderByWithRelationInput[];
    cursor?: Prisma.estados_radiadoresWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Estados_radiadoresCountAggregateInputType;
    _avg?: Estados_radiadoresAvgAggregateInputType;
    _sum?: Estados_radiadoresSumAggregateInputType;
    _min?: Estados_radiadoresMinAggregateInputType;
    _max?: Estados_radiadoresMaxAggregateInputType;
};
export type GetEstados_radiadoresAggregateType<T extends Estados_radiadoresAggregateArgs> = {
    [P in keyof T & keyof AggregateEstados_radiadores]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEstados_radiadores[P]> : Prisma.GetScalarType<T[P], AggregateEstados_radiadores[P]>;
};
export type estados_radiadoresGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.estados_radiadoresWhereInput;
    orderBy?: Prisma.estados_radiadoresOrderByWithAggregationInput | Prisma.estados_radiadoresOrderByWithAggregationInput[];
    by: Prisma.Estados_radiadoresScalarFieldEnum[] | Prisma.Estados_radiadoresScalarFieldEnum;
    having?: Prisma.estados_radiadoresScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Estados_radiadoresCountAggregateInputType | true;
    _avg?: Estados_radiadoresAvgAggregateInputType;
    _sum?: Estados_radiadoresSumAggregateInputType;
    _min?: Estados_radiadoresMinAggregateInputType;
    _max?: Estados_radiadoresMaxAggregateInputType;
};
export type Estados_radiadoresGroupByOutputType = {
    id: number;
    estado_radiadores: string;
    fecha: Date | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
    codigo_estancia: string;
    _count: Estados_radiadoresCountAggregateOutputType | null;
    _avg: Estados_radiadoresAvgAggregateOutputType | null;
    _sum: Estados_radiadoresSumAggregateOutputType | null;
    _min: Estados_radiadoresMinAggregateOutputType | null;
    _max: Estados_radiadoresMaxAggregateOutputType | null;
};
export type GetEstados_radiadoresGroupByPayload<T extends estados_radiadoresGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Estados_radiadoresGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Estados_radiadoresGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Estados_radiadoresGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Estados_radiadoresGroupByOutputType[P]>;
}>>;
export type estados_radiadoresWhereInput = {
    AND?: Prisma.estados_radiadoresWhereInput | Prisma.estados_radiadoresWhereInput[];
    OR?: Prisma.estados_radiadoresWhereInput[];
    NOT?: Prisma.estados_radiadoresWhereInput | Prisma.estados_radiadoresWhereInput[];
    id?: Prisma.IntFilter<"estados_radiadores"> | number;
    estado_radiadores?: Prisma.StringFilter<"estados_radiadores"> | string;
    fecha?: Prisma.DateTimeNullableFilter<"estados_radiadores"> | Date | string | null;
    horas?: Prisma.IntNullableFilter<"estados_radiadores"> | number | null;
    minutos?: Prisma.IntNullableFilter<"estados_radiadores"> | number | null;
    segundos?: Prisma.IntNullableFilter<"estados_radiadores"> | number | null;
    codigo_estancia?: Prisma.StringFilter<"estados_radiadores"> | string;
    estancias?: Prisma.XOR<Prisma.EstanciasScalarRelationFilter, Prisma.estanciasWhereInput>;
};
export type estados_radiadoresOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    estado_radiadores?: Prisma.SortOrder;
    fecha?: Prisma.SortOrderInput | Prisma.SortOrder;
    horas?: Prisma.SortOrderInput | Prisma.SortOrder;
    minutos?: Prisma.SortOrderInput | Prisma.SortOrder;
    segundos?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
    estancias?: Prisma.estanciasOrderByWithRelationInput;
    _relevance?: Prisma.estados_radiadoresOrderByRelevanceInput;
};
export type estados_radiadoresWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.estados_radiadoresWhereInput | Prisma.estados_radiadoresWhereInput[];
    OR?: Prisma.estados_radiadoresWhereInput[];
    NOT?: Prisma.estados_radiadoresWhereInput | Prisma.estados_radiadoresWhereInput[];
    estado_radiadores?: Prisma.StringFilter<"estados_radiadores"> | string;
    fecha?: Prisma.DateTimeNullableFilter<"estados_radiadores"> | Date | string | null;
    horas?: Prisma.IntNullableFilter<"estados_radiadores"> | number | null;
    minutos?: Prisma.IntNullableFilter<"estados_radiadores"> | number | null;
    segundos?: Prisma.IntNullableFilter<"estados_radiadores"> | number | null;
    codigo_estancia?: Prisma.StringFilter<"estados_radiadores"> | string;
    estancias?: Prisma.XOR<Prisma.EstanciasScalarRelationFilter, Prisma.estanciasWhereInput>;
}, "id">;
export type estados_radiadoresOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    estado_radiadores?: Prisma.SortOrder;
    fecha?: Prisma.SortOrderInput | Prisma.SortOrder;
    horas?: Prisma.SortOrderInput | Prisma.SortOrder;
    minutos?: Prisma.SortOrderInput | Prisma.SortOrder;
    segundos?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
    _count?: Prisma.estados_radiadoresCountOrderByAggregateInput;
    _avg?: Prisma.estados_radiadoresAvgOrderByAggregateInput;
    _max?: Prisma.estados_radiadoresMaxOrderByAggregateInput;
    _min?: Prisma.estados_radiadoresMinOrderByAggregateInput;
    _sum?: Prisma.estados_radiadoresSumOrderByAggregateInput;
};
export type estados_radiadoresScalarWhereWithAggregatesInput = {
    AND?: Prisma.estados_radiadoresScalarWhereWithAggregatesInput | Prisma.estados_radiadoresScalarWhereWithAggregatesInput[];
    OR?: Prisma.estados_radiadoresScalarWhereWithAggregatesInput[];
    NOT?: Prisma.estados_radiadoresScalarWhereWithAggregatesInput | Prisma.estados_radiadoresScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"estados_radiadores"> | number;
    estado_radiadores?: Prisma.StringWithAggregatesFilter<"estados_radiadores"> | string;
    fecha?: Prisma.DateTimeNullableWithAggregatesFilter<"estados_radiadores"> | Date | string | null;
    horas?: Prisma.IntNullableWithAggregatesFilter<"estados_radiadores"> | number | null;
    minutos?: Prisma.IntNullableWithAggregatesFilter<"estados_radiadores"> | number | null;
    segundos?: Prisma.IntNullableWithAggregatesFilter<"estados_radiadores"> | number | null;
    codigo_estancia?: Prisma.StringWithAggregatesFilter<"estados_radiadores"> | string;
};
export type estados_radiadoresCreateInput = {
    estado_radiadores: string;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
    estancias: Prisma.estanciasCreateNestedOneWithoutEstados_radiadoresInput;
};
export type estados_radiadoresUncheckedCreateInput = {
    id?: number;
    estado_radiadores: string;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
    codigo_estancia: string;
};
export type estados_radiadoresUpdateInput = {
    estado_radiadores?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    estancias?: Prisma.estanciasUpdateOneRequiredWithoutEstados_radiadoresNestedInput;
};
export type estados_radiadoresUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    estado_radiadores?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type estados_radiadoresCreateManyInput = {
    id?: number;
    estado_radiadores: string;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
    codigo_estancia: string;
};
export type estados_radiadoresUpdateManyMutationInput = {
    estado_radiadores?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type estados_radiadoresUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    estado_radiadores?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type Estados_radiadoresListRelationFilter = {
    every?: Prisma.estados_radiadoresWhereInput;
    some?: Prisma.estados_radiadoresWhereInput;
    none?: Prisma.estados_radiadoresWhereInput;
};
export type estados_radiadoresOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type estados_radiadoresOrderByRelevanceInput = {
    fields: Prisma.estados_radiadoresOrderByRelevanceFieldEnum | Prisma.estados_radiadoresOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type estados_radiadoresCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    estado_radiadores?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
};
export type estados_radiadoresAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
};
export type estados_radiadoresMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    estado_radiadores?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
};
export type estados_radiadoresMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    estado_radiadores?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
};
export type estados_radiadoresSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
};
export type estados_radiadoresCreateNestedManyWithoutEstanciasInput = {
    create?: Prisma.XOR<Prisma.estados_radiadoresCreateWithoutEstanciasInput, Prisma.estados_radiadoresUncheckedCreateWithoutEstanciasInput> | Prisma.estados_radiadoresCreateWithoutEstanciasInput[] | Prisma.estados_radiadoresUncheckedCreateWithoutEstanciasInput[];
    connectOrCreate?: Prisma.estados_radiadoresCreateOrConnectWithoutEstanciasInput | Prisma.estados_radiadoresCreateOrConnectWithoutEstanciasInput[];
    createMany?: Prisma.estados_radiadoresCreateManyEstanciasInputEnvelope;
    connect?: Prisma.estados_radiadoresWhereUniqueInput | Prisma.estados_radiadoresWhereUniqueInput[];
};
export type estados_radiadoresUncheckedCreateNestedManyWithoutEstanciasInput = {
    create?: Prisma.XOR<Prisma.estados_radiadoresCreateWithoutEstanciasInput, Prisma.estados_radiadoresUncheckedCreateWithoutEstanciasInput> | Prisma.estados_radiadoresCreateWithoutEstanciasInput[] | Prisma.estados_radiadoresUncheckedCreateWithoutEstanciasInput[];
    connectOrCreate?: Prisma.estados_radiadoresCreateOrConnectWithoutEstanciasInput | Prisma.estados_radiadoresCreateOrConnectWithoutEstanciasInput[];
    createMany?: Prisma.estados_radiadoresCreateManyEstanciasInputEnvelope;
    connect?: Prisma.estados_radiadoresWhereUniqueInput | Prisma.estados_radiadoresWhereUniqueInput[];
};
export type estados_radiadoresUpdateManyWithoutEstanciasNestedInput = {
    create?: Prisma.XOR<Prisma.estados_radiadoresCreateWithoutEstanciasInput, Prisma.estados_radiadoresUncheckedCreateWithoutEstanciasInput> | Prisma.estados_radiadoresCreateWithoutEstanciasInput[] | Prisma.estados_radiadoresUncheckedCreateWithoutEstanciasInput[];
    connectOrCreate?: Prisma.estados_radiadoresCreateOrConnectWithoutEstanciasInput | Prisma.estados_radiadoresCreateOrConnectWithoutEstanciasInput[];
    upsert?: Prisma.estados_radiadoresUpsertWithWhereUniqueWithoutEstanciasInput | Prisma.estados_radiadoresUpsertWithWhereUniqueWithoutEstanciasInput[];
    createMany?: Prisma.estados_radiadoresCreateManyEstanciasInputEnvelope;
    set?: Prisma.estados_radiadoresWhereUniqueInput | Prisma.estados_radiadoresWhereUniqueInput[];
    disconnect?: Prisma.estados_radiadoresWhereUniqueInput | Prisma.estados_radiadoresWhereUniqueInput[];
    delete?: Prisma.estados_radiadoresWhereUniqueInput | Prisma.estados_radiadoresWhereUniqueInput[];
    connect?: Prisma.estados_radiadoresWhereUniqueInput | Prisma.estados_radiadoresWhereUniqueInput[];
    update?: Prisma.estados_radiadoresUpdateWithWhereUniqueWithoutEstanciasInput | Prisma.estados_radiadoresUpdateWithWhereUniqueWithoutEstanciasInput[];
    updateMany?: Prisma.estados_radiadoresUpdateManyWithWhereWithoutEstanciasInput | Prisma.estados_radiadoresUpdateManyWithWhereWithoutEstanciasInput[];
    deleteMany?: Prisma.estados_radiadoresScalarWhereInput | Prisma.estados_radiadoresScalarWhereInput[];
};
export type estados_radiadoresUncheckedUpdateManyWithoutEstanciasNestedInput = {
    create?: Prisma.XOR<Prisma.estados_radiadoresCreateWithoutEstanciasInput, Prisma.estados_radiadoresUncheckedCreateWithoutEstanciasInput> | Prisma.estados_radiadoresCreateWithoutEstanciasInput[] | Prisma.estados_radiadoresUncheckedCreateWithoutEstanciasInput[];
    connectOrCreate?: Prisma.estados_radiadoresCreateOrConnectWithoutEstanciasInput | Prisma.estados_radiadoresCreateOrConnectWithoutEstanciasInput[];
    upsert?: Prisma.estados_radiadoresUpsertWithWhereUniqueWithoutEstanciasInput | Prisma.estados_radiadoresUpsertWithWhereUniqueWithoutEstanciasInput[];
    createMany?: Prisma.estados_radiadoresCreateManyEstanciasInputEnvelope;
    set?: Prisma.estados_radiadoresWhereUniqueInput | Prisma.estados_radiadoresWhereUniqueInput[];
    disconnect?: Prisma.estados_radiadoresWhereUniqueInput | Prisma.estados_radiadoresWhereUniqueInput[];
    delete?: Prisma.estados_radiadoresWhereUniqueInput | Prisma.estados_radiadoresWhereUniqueInput[];
    connect?: Prisma.estados_radiadoresWhereUniqueInput | Prisma.estados_radiadoresWhereUniqueInput[];
    update?: Prisma.estados_radiadoresUpdateWithWhereUniqueWithoutEstanciasInput | Prisma.estados_radiadoresUpdateWithWhereUniqueWithoutEstanciasInput[];
    updateMany?: Prisma.estados_radiadoresUpdateManyWithWhereWithoutEstanciasInput | Prisma.estados_radiadoresUpdateManyWithWhereWithoutEstanciasInput[];
    deleteMany?: Prisma.estados_radiadoresScalarWhereInput | Prisma.estados_radiadoresScalarWhereInput[];
};
export type estados_radiadoresCreateWithoutEstanciasInput = {
    estado_radiadores: string;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
};
export type estados_radiadoresUncheckedCreateWithoutEstanciasInput = {
    id?: number;
    estado_radiadores: string;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
};
export type estados_radiadoresCreateOrConnectWithoutEstanciasInput = {
    where: Prisma.estados_radiadoresWhereUniqueInput;
    create: Prisma.XOR<Prisma.estados_radiadoresCreateWithoutEstanciasInput, Prisma.estados_radiadoresUncheckedCreateWithoutEstanciasInput>;
};
export type estados_radiadoresCreateManyEstanciasInputEnvelope = {
    data: Prisma.estados_radiadoresCreateManyEstanciasInput | Prisma.estados_radiadoresCreateManyEstanciasInput[];
    skipDuplicates?: boolean;
};
export type estados_radiadoresUpsertWithWhereUniqueWithoutEstanciasInput = {
    where: Prisma.estados_radiadoresWhereUniqueInput;
    update: Prisma.XOR<Prisma.estados_radiadoresUpdateWithoutEstanciasInput, Prisma.estados_radiadoresUncheckedUpdateWithoutEstanciasInput>;
    create: Prisma.XOR<Prisma.estados_radiadoresCreateWithoutEstanciasInput, Prisma.estados_radiadoresUncheckedCreateWithoutEstanciasInput>;
};
export type estados_radiadoresUpdateWithWhereUniqueWithoutEstanciasInput = {
    where: Prisma.estados_radiadoresWhereUniqueInput;
    data: Prisma.XOR<Prisma.estados_radiadoresUpdateWithoutEstanciasInput, Prisma.estados_radiadoresUncheckedUpdateWithoutEstanciasInput>;
};
export type estados_radiadoresUpdateManyWithWhereWithoutEstanciasInput = {
    where: Prisma.estados_radiadoresScalarWhereInput;
    data: Prisma.XOR<Prisma.estados_radiadoresUpdateManyMutationInput, Prisma.estados_radiadoresUncheckedUpdateManyWithoutEstanciasInput>;
};
export type estados_radiadoresScalarWhereInput = {
    AND?: Prisma.estados_radiadoresScalarWhereInput | Prisma.estados_radiadoresScalarWhereInput[];
    OR?: Prisma.estados_radiadoresScalarWhereInput[];
    NOT?: Prisma.estados_radiadoresScalarWhereInput | Prisma.estados_radiadoresScalarWhereInput[];
    id?: Prisma.IntFilter<"estados_radiadores"> | number;
    estado_radiadores?: Prisma.StringFilter<"estados_radiadores"> | string;
    fecha?: Prisma.DateTimeNullableFilter<"estados_radiadores"> | Date | string | null;
    horas?: Prisma.IntNullableFilter<"estados_radiadores"> | number | null;
    minutos?: Prisma.IntNullableFilter<"estados_radiadores"> | number | null;
    segundos?: Prisma.IntNullableFilter<"estados_radiadores"> | number | null;
    codigo_estancia?: Prisma.StringFilter<"estados_radiadores"> | string;
};
export type estados_radiadoresCreateManyEstanciasInput = {
    id?: number;
    estado_radiadores: string;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
};
export type estados_radiadoresUpdateWithoutEstanciasInput = {
    estado_radiadores?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type estados_radiadoresUncheckedUpdateWithoutEstanciasInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    estado_radiadores?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type estados_radiadoresUncheckedUpdateManyWithoutEstanciasInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    estado_radiadores?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type estados_radiadoresSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    estado_radiadores?: boolean;
    fecha?: boolean;
    horas?: boolean;
    minutos?: boolean;
    segundos?: boolean;
    codigo_estancia?: boolean;
    estancias?: boolean | Prisma.estanciasDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["estados_radiadores"]>;
export type estados_radiadoresSelectScalar = {
    id?: boolean;
    estado_radiadores?: boolean;
    fecha?: boolean;
    horas?: boolean;
    minutos?: boolean;
    segundos?: boolean;
    codigo_estancia?: boolean;
};
export type estados_radiadoresOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "estado_radiadores" | "fecha" | "horas" | "minutos" | "segundos" | "codigo_estancia", ExtArgs["result"]["estados_radiadores"]>;
export type estados_radiadoresInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    estancias?: boolean | Prisma.estanciasDefaultArgs<ExtArgs>;
};
export type $estados_radiadoresPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "estados_radiadores";
    objects: {
        estancias: Prisma.$estanciasPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        estado_radiadores: string;
        fecha: Date | null;
        horas: number | null;
        minutos: number | null;
        segundos: number | null;
        codigo_estancia: string;
    }, ExtArgs["result"]["estados_radiadores"]>;
    composites: {};
};
export type estados_radiadoresGetPayload<S extends boolean | null | undefined | estados_radiadoresDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$estados_radiadoresPayload, S>;
export type estados_radiadoresCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<estados_radiadoresFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Estados_radiadoresCountAggregateInputType | true;
};
export interface estados_radiadoresDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['estados_radiadores'];
        meta: {
            name: 'estados_radiadores';
        };
    };
    findUnique<T extends estados_radiadoresFindUniqueArgs>(args: Prisma.SelectSubset<T, estados_radiadoresFindUniqueArgs<ExtArgs>>): Prisma.Prisma__estados_radiadoresClient<runtime.Types.Result.GetResult<Prisma.$estados_radiadoresPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends estados_radiadoresFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, estados_radiadoresFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__estados_radiadoresClient<runtime.Types.Result.GetResult<Prisma.$estados_radiadoresPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends estados_radiadoresFindFirstArgs>(args?: Prisma.SelectSubset<T, estados_radiadoresFindFirstArgs<ExtArgs>>): Prisma.Prisma__estados_radiadoresClient<runtime.Types.Result.GetResult<Prisma.$estados_radiadoresPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends estados_radiadoresFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, estados_radiadoresFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__estados_radiadoresClient<runtime.Types.Result.GetResult<Prisma.$estados_radiadoresPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends estados_radiadoresFindManyArgs>(args?: Prisma.SelectSubset<T, estados_radiadoresFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$estados_radiadoresPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends estados_radiadoresCreateArgs>(args: Prisma.SelectSubset<T, estados_radiadoresCreateArgs<ExtArgs>>): Prisma.Prisma__estados_radiadoresClient<runtime.Types.Result.GetResult<Prisma.$estados_radiadoresPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends estados_radiadoresCreateManyArgs>(args?: Prisma.SelectSubset<T, estados_radiadoresCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends estados_radiadoresDeleteArgs>(args: Prisma.SelectSubset<T, estados_radiadoresDeleteArgs<ExtArgs>>): Prisma.Prisma__estados_radiadoresClient<runtime.Types.Result.GetResult<Prisma.$estados_radiadoresPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends estados_radiadoresUpdateArgs>(args: Prisma.SelectSubset<T, estados_radiadoresUpdateArgs<ExtArgs>>): Prisma.Prisma__estados_radiadoresClient<runtime.Types.Result.GetResult<Prisma.$estados_radiadoresPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends estados_radiadoresDeleteManyArgs>(args?: Prisma.SelectSubset<T, estados_radiadoresDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends estados_radiadoresUpdateManyArgs>(args: Prisma.SelectSubset<T, estados_radiadoresUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends estados_radiadoresUpsertArgs>(args: Prisma.SelectSubset<T, estados_radiadoresUpsertArgs<ExtArgs>>): Prisma.Prisma__estados_radiadoresClient<runtime.Types.Result.GetResult<Prisma.$estados_radiadoresPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends estados_radiadoresCountArgs>(args?: Prisma.Subset<T, estados_radiadoresCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Estados_radiadoresCountAggregateOutputType> : number>;
    aggregate<T extends Estados_radiadoresAggregateArgs>(args: Prisma.Subset<T, Estados_radiadoresAggregateArgs>): Prisma.PrismaPromise<GetEstados_radiadoresAggregateType<T>>;
    groupBy<T extends estados_radiadoresGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: estados_radiadoresGroupByArgs['orderBy'];
    } : {
        orderBy?: estados_radiadoresGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, estados_radiadoresGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEstados_radiadoresGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: estados_radiadoresFieldRefs;
}
export interface Prisma__estados_radiadoresClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    estancias<T extends Prisma.estanciasDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.estanciasDefaultArgs<ExtArgs>>): Prisma.Prisma__estanciasClient<runtime.Types.Result.GetResult<Prisma.$estanciasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface estados_radiadoresFieldRefs {
    readonly id: Prisma.FieldRef<"estados_radiadores", 'Int'>;
    readonly estado_radiadores: Prisma.FieldRef<"estados_radiadores", 'String'>;
    readonly fecha: Prisma.FieldRef<"estados_radiadores", 'DateTime'>;
    readonly horas: Prisma.FieldRef<"estados_radiadores", 'Int'>;
    readonly minutos: Prisma.FieldRef<"estados_radiadores", 'Int'>;
    readonly segundos: Prisma.FieldRef<"estados_radiadores", 'Int'>;
    readonly codigo_estancia: Prisma.FieldRef<"estados_radiadores", 'String'>;
}
export type estados_radiadoresFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_radiadoresSelect<ExtArgs> | null;
    omit?: Prisma.estados_radiadoresOmit<ExtArgs> | null;
    include?: Prisma.estados_radiadoresInclude<ExtArgs> | null;
    where: Prisma.estados_radiadoresWhereUniqueInput;
};
export type estados_radiadoresFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_radiadoresSelect<ExtArgs> | null;
    omit?: Prisma.estados_radiadoresOmit<ExtArgs> | null;
    include?: Prisma.estados_radiadoresInclude<ExtArgs> | null;
    where: Prisma.estados_radiadoresWhereUniqueInput;
};
export type estados_radiadoresFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type estados_radiadoresFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type estados_radiadoresFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type estados_radiadoresCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_radiadoresSelect<ExtArgs> | null;
    omit?: Prisma.estados_radiadoresOmit<ExtArgs> | null;
    include?: Prisma.estados_radiadoresInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.estados_radiadoresCreateInput, Prisma.estados_radiadoresUncheckedCreateInput>;
};
export type estados_radiadoresCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.estados_radiadoresCreateManyInput | Prisma.estados_radiadoresCreateManyInput[];
    skipDuplicates?: boolean;
};
export type estados_radiadoresUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_radiadoresSelect<ExtArgs> | null;
    omit?: Prisma.estados_radiadoresOmit<ExtArgs> | null;
    include?: Prisma.estados_radiadoresInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.estados_radiadoresUpdateInput, Prisma.estados_radiadoresUncheckedUpdateInput>;
    where: Prisma.estados_radiadoresWhereUniqueInput;
};
export type estados_radiadoresUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.estados_radiadoresUpdateManyMutationInput, Prisma.estados_radiadoresUncheckedUpdateManyInput>;
    where?: Prisma.estados_radiadoresWhereInput;
    limit?: number;
};
export type estados_radiadoresUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_radiadoresSelect<ExtArgs> | null;
    omit?: Prisma.estados_radiadoresOmit<ExtArgs> | null;
    include?: Prisma.estados_radiadoresInclude<ExtArgs> | null;
    where: Prisma.estados_radiadoresWhereUniqueInput;
    create: Prisma.XOR<Prisma.estados_radiadoresCreateInput, Prisma.estados_radiadoresUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.estados_radiadoresUpdateInput, Prisma.estados_radiadoresUncheckedUpdateInput>;
};
export type estados_radiadoresDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_radiadoresSelect<ExtArgs> | null;
    omit?: Prisma.estados_radiadoresOmit<ExtArgs> | null;
    include?: Prisma.estados_radiadoresInclude<ExtArgs> | null;
    where: Prisma.estados_radiadoresWhereUniqueInput;
};
export type estados_radiadoresDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.estados_radiadoresWhereInput;
    limit?: number;
};
export type estados_radiadoresDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_radiadoresSelect<ExtArgs> | null;
    omit?: Prisma.estados_radiadoresOmit<ExtArgs> | null;
    include?: Prisma.estados_radiadoresInclude<ExtArgs> | null;
};
