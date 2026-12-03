import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type temperatura_programadaModel = runtime.Types.Result.DefaultSelection<Prisma.$temperatura_programadaPayload>;
export type AggregateTemperatura_programada = {
    _count: Temperatura_programadaCountAggregateOutputType | null;
    _avg: Temperatura_programadaAvgAggregateOutputType | null;
    _sum: Temperatura_programadaSumAggregateOutputType | null;
    _min: Temperatura_programadaMinAggregateOutputType | null;
    _max: Temperatura_programadaMaxAggregateOutputType | null;
};
export type Temperatura_programadaAvgAggregateOutputType = {
    id: number | null;
    temperatura_confort: runtime.Decimal | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
};
export type Temperatura_programadaSumAggregateOutputType = {
    id: number | null;
    temperatura_confort: runtime.Decimal | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
};
export type Temperatura_programadaMinAggregateOutputType = {
    id: number | null;
    temperatura_confort: runtime.Decimal | null;
    fecha: Date | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
    codigo_estancia: string | null;
};
export type Temperatura_programadaMaxAggregateOutputType = {
    id: number | null;
    temperatura_confort: runtime.Decimal | null;
    fecha: Date | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
    codigo_estancia: string | null;
};
export type Temperatura_programadaCountAggregateOutputType = {
    id: number;
    temperatura_confort: number;
    fecha: number;
    horas: number;
    minutos: number;
    segundos: number;
    codigo_estancia: number;
    _all: number;
};
export type Temperatura_programadaAvgAggregateInputType = {
    id?: true;
    temperatura_confort?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
};
export type Temperatura_programadaSumAggregateInputType = {
    id?: true;
    temperatura_confort?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
};
export type Temperatura_programadaMinAggregateInputType = {
    id?: true;
    temperatura_confort?: true;
    fecha?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
    codigo_estancia?: true;
};
export type Temperatura_programadaMaxAggregateInputType = {
    id?: true;
    temperatura_confort?: true;
    fecha?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
    codigo_estancia?: true;
};
export type Temperatura_programadaCountAggregateInputType = {
    id?: true;
    temperatura_confort?: true;
    fecha?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
    codigo_estancia?: true;
    _all?: true;
};
export type Temperatura_programadaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.temperatura_programadaWhereInput;
    orderBy?: Prisma.temperatura_programadaOrderByWithRelationInput | Prisma.temperatura_programadaOrderByWithRelationInput[];
    cursor?: Prisma.temperatura_programadaWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Temperatura_programadaCountAggregateInputType;
    _avg?: Temperatura_programadaAvgAggregateInputType;
    _sum?: Temperatura_programadaSumAggregateInputType;
    _min?: Temperatura_programadaMinAggregateInputType;
    _max?: Temperatura_programadaMaxAggregateInputType;
};
export type GetTemperatura_programadaAggregateType<T extends Temperatura_programadaAggregateArgs> = {
    [P in keyof T & keyof AggregateTemperatura_programada]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTemperatura_programada[P]> : Prisma.GetScalarType<T[P], AggregateTemperatura_programada[P]>;
};
export type temperatura_programadaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.temperatura_programadaWhereInput;
    orderBy?: Prisma.temperatura_programadaOrderByWithAggregationInput | Prisma.temperatura_programadaOrderByWithAggregationInput[];
    by: Prisma.Temperatura_programadaScalarFieldEnum[] | Prisma.Temperatura_programadaScalarFieldEnum;
    having?: Prisma.temperatura_programadaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Temperatura_programadaCountAggregateInputType | true;
    _avg?: Temperatura_programadaAvgAggregateInputType;
    _sum?: Temperatura_programadaSumAggregateInputType;
    _min?: Temperatura_programadaMinAggregateInputType;
    _max?: Temperatura_programadaMaxAggregateInputType;
};
export type Temperatura_programadaGroupByOutputType = {
    id: number;
    temperatura_confort: runtime.Decimal | null;
    fecha: Date | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
    codigo_estancia: string;
    _count: Temperatura_programadaCountAggregateOutputType | null;
    _avg: Temperatura_programadaAvgAggregateOutputType | null;
    _sum: Temperatura_programadaSumAggregateOutputType | null;
    _min: Temperatura_programadaMinAggregateOutputType | null;
    _max: Temperatura_programadaMaxAggregateOutputType | null;
};
export type GetTemperatura_programadaGroupByPayload<T extends temperatura_programadaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Temperatura_programadaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Temperatura_programadaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Temperatura_programadaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Temperatura_programadaGroupByOutputType[P]>;
}>>;
export type temperatura_programadaWhereInput = {
    AND?: Prisma.temperatura_programadaWhereInput | Prisma.temperatura_programadaWhereInput[];
    OR?: Prisma.temperatura_programadaWhereInput[];
    NOT?: Prisma.temperatura_programadaWhereInput | Prisma.temperatura_programadaWhereInput[];
    id?: Prisma.IntFilter<"temperatura_programada"> | number;
    temperatura_confort?: Prisma.DecimalNullableFilter<"temperatura_programada"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.DateTimeNullableFilter<"temperatura_programada"> | Date | string | null;
    horas?: Prisma.IntNullableFilter<"temperatura_programada"> | number | null;
    minutos?: Prisma.IntNullableFilter<"temperatura_programada"> | number | null;
    segundos?: Prisma.IntNullableFilter<"temperatura_programada"> | number | null;
    codigo_estancia?: Prisma.StringFilter<"temperatura_programada"> | string;
    estancias?: Prisma.XOR<Prisma.EstanciasScalarRelationFilter, Prisma.estanciasWhereInput>;
};
export type temperatura_programadaOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    temperatura_confort?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha?: Prisma.SortOrderInput | Prisma.SortOrder;
    horas?: Prisma.SortOrderInput | Prisma.SortOrder;
    minutos?: Prisma.SortOrderInput | Prisma.SortOrder;
    segundos?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
    estancias?: Prisma.estanciasOrderByWithRelationInput;
    _relevance?: Prisma.temperatura_programadaOrderByRelevanceInput;
};
export type temperatura_programadaWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.temperatura_programadaWhereInput | Prisma.temperatura_programadaWhereInput[];
    OR?: Prisma.temperatura_programadaWhereInput[];
    NOT?: Prisma.temperatura_programadaWhereInput | Prisma.temperatura_programadaWhereInput[];
    temperatura_confort?: Prisma.DecimalNullableFilter<"temperatura_programada"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.DateTimeNullableFilter<"temperatura_programada"> | Date | string | null;
    horas?: Prisma.IntNullableFilter<"temperatura_programada"> | number | null;
    minutos?: Prisma.IntNullableFilter<"temperatura_programada"> | number | null;
    segundos?: Prisma.IntNullableFilter<"temperatura_programada"> | number | null;
    codigo_estancia?: Prisma.StringFilter<"temperatura_programada"> | string;
    estancias?: Prisma.XOR<Prisma.EstanciasScalarRelationFilter, Prisma.estanciasWhereInput>;
}, "id">;
export type temperatura_programadaOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    temperatura_confort?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha?: Prisma.SortOrderInput | Prisma.SortOrder;
    horas?: Prisma.SortOrderInput | Prisma.SortOrder;
    minutos?: Prisma.SortOrderInput | Prisma.SortOrder;
    segundos?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
    _count?: Prisma.temperatura_programadaCountOrderByAggregateInput;
    _avg?: Prisma.temperatura_programadaAvgOrderByAggregateInput;
    _max?: Prisma.temperatura_programadaMaxOrderByAggregateInput;
    _min?: Prisma.temperatura_programadaMinOrderByAggregateInput;
    _sum?: Prisma.temperatura_programadaSumOrderByAggregateInput;
};
export type temperatura_programadaScalarWhereWithAggregatesInput = {
    AND?: Prisma.temperatura_programadaScalarWhereWithAggregatesInput | Prisma.temperatura_programadaScalarWhereWithAggregatesInput[];
    OR?: Prisma.temperatura_programadaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.temperatura_programadaScalarWhereWithAggregatesInput | Prisma.temperatura_programadaScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"temperatura_programada"> | number;
    temperatura_confort?: Prisma.DecimalNullableWithAggregatesFilter<"temperatura_programada"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.DateTimeNullableWithAggregatesFilter<"temperatura_programada"> | Date | string | null;
    horas?: Prisma.IntNullableWithAggregatesFilter<"temperatura_programada"> | number | null;
    minutos?: Prisma.IntNullableWithAggregatesFilter<"temperatura_programada"> | number | null;
    segundos?: Prisma.IntNullableWithAggregatesFilter<"temperatura_programada"> | number | null;
    codigo_estancia?: Prisma.StringWithAggregatesFilter<"temperatura_programada"> | string;
};
export type temperatura_programadaCreateInput = {
    temperatura_confort?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
    estancias: Prisma.estanciasCreateNestedOneWithoutTemperatura_programadaInput;
};
export type temperatura_programadaUncheckedCreateInput = {
    id?: number;
    temperatura_confort?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
    codigo_estancia: string;
};
export type temperatura_programadaUpdateInput = {
    temperatura_confort?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    estancias?: Prisma.estanciasUpdateOneRequiredWithoutTemperatura_programadaNestedInput;
};
export type temperatura_programadaUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    temperatura_confort?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type temperatura_programadaCreateManyInput = {
    id?: number;
    temperatura_confort?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
    codigo_estancia: string;
};
export type temperatura_programadaUpdateManyMutationInput = {
    temperatura_confort?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type temperatura_programadaUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    temperatura_confort?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type Temperatura_programadaListRelationFilter = {
    every?: Prisma.temperatura_programadaWhereInput;
    some?: Prisma.temperatura_programadaWhereInput;
    none?: Prisma.temperatura_programadaWhereInput;
};
export type temperatura_programadaOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type temperatura_programadaOrderByRelevanceInput = {
    fields: Prisma.temperatura_programadaOrderByRelevanceFieldEnum | Prisma.temperatura_programadaOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type temperatura_programadaCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura_confort?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
};
export type temperatura_programadaAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura_confort?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
};
export type temperatura_programadaMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura_confort?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
};
export type temperatura_programadaMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura_confort?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
};
export type temperatura_programadaSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura_confort?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
};
export type temperatura_programadaCreateNestedManyWithoutEstanciasInput = {
    create?: Prisma.XOR<Prisma.temperatura_programadaCreateWithoutEstanciasInput, Prisma.temperatura_programadaUncheckedCreateWithoutEstanciasInput> | Prisma.temperatura_programadaCreateWithoutEstanciasInput[] | Prisma.temperatura_programadaUncheckedCreateWithoutEstanciasInput[];
    connectOrCreate?: Prisma.temperatura_programadaCreateOrConnectWithoutEstanciasInput | Prisma.temperatura_programadaCreateOrConnectWithoutEstanciasInput[];
    createMany?: Prisma.temperatura_programadaCreateManyEstanciasInputEnvelope;
    connect?: Prisma.temperatura_programadaWhereUniqueInput | Prisma.temperatura_programadaWhereUniqueInput[];
};
export type temperatura_programadaUncheckedCreateNestedManyWithoutEstanciasInput = {
    create?: Prisma.XOR<Prisma.temperatura_programadaCreateWithoutEstanciasInput, Prisma.temperatura_programadaUncheckedCreateWithoutEstanciasInput> | Prisma.temperatura_programadaCreateWithoutEstanciasInput[] | Prisma.temperatura_programadaUncheckedCreateWithoutEstanciasInput[];
    connectOrCreate?: Prisma.temperatura_programadaCreateOrConnectWithoutEstanciasInput | Prisma.temperatura_programadaCreateOrConnectWithoutEstanciasInput[];
    createMany?: Prisma.temperatura_programadaCreateManyEstanciasInputEnvelope;
    connect?: Prisma.temperatura_programadaWhereUniqueInput | Prisma.temperatura_programadaWhereUniqueInput[];
};
export type temperatura_programadaUpdateManyWithoutEstanciasNestedInput = {
    create?: Prisma.XOR<Prisma.temperatura_programadaCreateWithoutEstanciasInput, Prisma.temperatura_programadaUncheckedCreateWithoutEstanciasInput> | Prisma.temperatura_programadaCreateWithoutEstanciasInput[] | Prisma.temperatura_programadaUncheckedCreateWithoutEstanciasInput[];
    connectOrCreate?: Prisma.temperatura_programadaCreateOrConnectWithoutEstanciasInput | Prisma.temperatura_programadaCreateOrConnectWithoutEstanciasInput[];
    upsert?: Prisma.temperatura_programadaUpsertWithWhereUniqueWithoutEstanciasInput | Prisma.temperatura_programadaUpsertWithWhereUniqueWithoutEstanciasInput[];
    createMany?: Prisma.temperatura_programadaCreateManyEstanciasInputEnvelope;
    set?: Prisma.temperatura_programadaWhereUniqueInput | Prisma.temperatura_programadaWhereUniqueInput[];
    disconnect?: Prisma.temperatura_programadaWhereUniqueInput | Prisma.temperatura_programadaWhereUniqueInput[];
    delete?: Prisma.temperatura_programadaWhereUniqueInput | Prisma.temperatura_programadaWhereUniqueInput[];
    connect?: Prisma.temperatura_programadaWhereUniqueInput | Prisma.temperatura_programadaWhereUniqueInput[];
    update?: Prisma.temperatura_programadaUpdateWithWhereUniqueWithoutEstanciasInput | Prisma.temperatura_programadaUpdateWithWhereUniqueWithoutEstanciasInput[];
    updateMany?: Prisma.temperatura_programadaUpdateManyWithWhereWithoutEstanciasInput | Prisma.temperatura_programadaUpdateManyWithWhereWithoutEstanciasInput[];
    deleteMany?: Prisma.temperatura_programadaScalarWhereInput | Prisma.temperatura_programadaScalarWhereInput[];
};
export type temperatura_programadaUncheckedUpdateManyWithoutEstanciasNestedInput = {
    create?: Prisma.XOR<Prisma.temperatura_programadaCreateWithoutEstanciasInput, Prisma.temperatura_programadaUncheckedCreateWithoutEstanciasInput> | Prisma.temperatura_programadaCreateWithoutEstanciasInput[] | Prisma.temperatura_programadaUncheckedCreateWithoutEstanciasInput[];
    connectOrCreate?: Prisma.temperatura_programadaCreateOrConnectWithoutEstanciasInput | Prisma.temperatura_programadaCreateOrConnectWithoutEstanciasInput[];
    upsert?: Prisma.temperatura_programadaUpsertWithWhereUniqueWithoutEstanciasInput | Prisma.temperatura_programadaUpsertWithWhereUniqueWithoutEstanciasInput[];
    createMany?: Prisma.temperatura_programadaCreateManyEstanciasInputEnvelope;
    set?: Prisma.temperatura_programadaWhereUniqueInput | Prisma.temperatura_programadaWhereUniqueInput[];
    disconnect?: Prisma.temperatura_programadaWhereUniqueInput | Prisma.temperatura_programadaWhereUniqueInput[];
    delete?: Prisma.temperatura_programadaWhereUniqueInput | Prisma.temperatura_programadaWhereUniqueInput[];
    connect?: Prisma.temperatura_programadaWhereUniqueInput | Prisma.temperatura_programadaWhereUniqueInput[];
    update?: Prisma.temperatura_programadaUpdateWithWhereUniqueWithoutEstanciasInput | Prisma.temperatura_programadaUpdateWithWhereUniqueWithoutEstanciasInput[];
    updateMany?: Prisma.temperatura_programadaUpdateManyWithWhereWithoutEstanciasInput | Prisma.temperatura_programadaUpdateManyWithWhereWithoutEstanciasInput[];
    deleteMany?: Prisma.temperatura_programadaScalarWhereInput | Prisma.temperatura_programadaScalarWhereInput[];
};
export type NullableDecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type temperatura_programadaCreateWithoutEstanciasInput = {
    temperatura_confort?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
};
export type temperatura_programadaUncheckedCreateWithoutEstanciasInput = {
    id?: number;
    temperatura_confort?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
};
export type temperatura_programadaCreateOrConnectWithoutEstanciasInput = {
    where: Prisma.temperatura_programadaWhereUniqueInput;
    create: Prisma.XOR<Prisma.temperatura_programadaCreateWithoutEstanciasInput, Prisma.temperatura_programadaUncheckedCreateWithoutEstanciasInput>;
};
export type temperatura_programadaCreateManyEstanciasInputEnvelope = {
    data: Prisma.temperatura_programadaCreateManyEstanciasInput | Prisma.temperatura_programadaCreateManyEstanciasInput[];
    skipDuplicates?: boolean;
};
export type temperatura_programadaUpsertWithWhereUniqueWithoutEstanciasInput = {
    where: Prisma.temperatura_programadaWhereUniqueInput;
    update: Prisma.XOR<Prisma.temperatura_programadaUpdateWithoutEstanciasInput, Prisma.temperatura_programadaUncheckedUpdateWithoutEstanciasInput>;
    create: Prisma.XOR<Prisma.temperatura_programadaCreateWithoutEstanciasInput, Prisma.temperatura_programadaUncheckedCreateWithoutEstanciasInput>;
};
export type temperatura_programadaUpdateWithWhereUniqueWithoutEstanciasInput = {
    where: Prisma.temperatura_programadaWhereUniqueInput;
    data: Prisma.XOR<Prisma.temperatura_programadaUpdateWithoutEstanciasInput, Prisma.temperatura_programadaUncheckedUpdateWithoutEstanciasInput>;
};
export type temperatura_programadaUpdateManyWithWhereWithoutEstanciasInput = {
    where: Prisma.temperatura_programadaScalarWhereInput;
    data: Prisma.XOR<Prisma.temperatura_programadaUpdateManyMutationInput, Prisma.temperatura_programadaUncheckedUpdateManyWithoutEstanciasInput>;
};
export type temperatura_programadaScalarWhereInput = {
    AND?: Prisma.temperatura_programadaScalarWhereInput | Prisma.temperatura_programadaScalarWhereInput[];
    OR?: Prisma.temperatura_programadaScalarWhereInput[];
    NOT?: Prisma.temperatura_programadaScalarWhereInput | Prisma.temperatura_programadaScalarWhereInput[];
    id?: Prisma.IntFilter<"temperatura_programada"> | number;
    temperatura_confort?: Prisma.DecimalNullableFilter<"temperatura_programada"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.DateTimeNullableFilter<"temperatura_programada"> | Date | string | null;
    horas?: Prisma.IntNullableFilter<"temperatura_programada"> | number | null;
    minutos?: Prisma.IntNullableFilter<"temperatura_programada"> | number | null;
    segundos?: Prisma.IntNullableFilter<"temperatura_programada"> | number | null;
    codigo_estancia?: Prisma.StringFilter<"temperatura_programada"> | string;
};
export type temperatura_programadaCreateManyEstanciasInput = {
    id?: number;
    temperatura_confort?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
};
export type temperatura_programadaUpdateWithoutEstanciasInput = {
    temperatura_confort?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type temperatura_programadaUncheckedUpdateWithoutEstanciasInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    temperatura_confort?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type temperatura_programadaUncheckedUpdateManyWithoutEstanciasInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    temperatura_confort?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type temperatura_programadaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    temperatura_confort?: boolean;
    fecha?: boolean;
    horas?: boolean;
    minutos?: boolean;
    segundos?: boolean;
    codigo_estancia?: boolean;
    estancias?: boolean | Prisma.estanciasDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["temperatura_programada"]>;
export type temperatura_programadaSelectScalar = {
    id?: boolean;
    temperatura_confort?: boolean;
    fecha?: boolean;
    horas?: boolean;
    minutos?: boolean;
    segundos?: boolean;
    codigo_estancia?: boolean;
};
export type temperatura_programadaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "temperatura_confort" | "fecha" | "horas" | "minutos" | "segundos" | "codigo_estancia", ExtArgs["result"]["temperatura_programada"]>;
export type temperatura_programadaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    estancias?: boolean | Prisma.estanciasDefaultArgs<ExtArgs>;
};
export type $temperatura_programadaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "temperatura_programada";
    objects: {
        estancias: Prisma.$estanciasPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        temperatura_confort: runtime.Decimal | null;
        fecha: Date | null;
        horas: number | null;
        minutos: number | null;
        segundos: number | null;
        codigo_estancia: string;
    }, ExtArgs["result"]["temperatura_programada"]>;
    composites: {};
};
export type temperatura_programadaGetPayload<S extends boolean | null | undefined | temperatura_programadaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$temperatura_programadaPayload, S>;
export type temperatura_programadaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<temperatura_programadaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Temperatura_programadaCountAggregateInputType | true;
};
export interface temperatura_programadaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['temperatura_programada'];
        meta: {
            name: 'temperatura_programada';
        };
    };
    findUnique<T extends temperatura_programadaFindUniqueArgs>(args: Prisma.SelectSubset<T, temperatura_programadaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__temperatura_programadaClient<runtime.Types.Result.GetResult<Prisma.$temperatura_programadaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends temperatura_programadaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, temperatura_programadaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__temperatura_programadaClient<runtime.Types.Result.GetResult<Prisma.$temperatura_programadaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends temperatura_programadaFindFirstArgs>(args?: Prisma.SelectSubset<T, temperatura_programadaFindFirstArgs<ExtArgs>>): Prisma.Prisma__temperatura_programadaClient<runtime.Types.Result.GetResult<Prisma.$temperatura_programadaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends temperatura_programadaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, temperatura_programadaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__temperatura_programadaClient<runtime.Types.Result.GetResult<Prisma.$temperatura_programadaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends temperatura_programadaFindManyArgs>(args?: Prisma.SelectSubset<T, temperatura_programadaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$temperatura_programadaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends temperatura_programadaCreateArgs>(args: Prisma.SelectSubset<T, temperatura_programadaCreateArgs<ExtArgs>>): Prisma.Prisma__temperatura_programadaClient<runtime.Types.Result.GetResult<Prisma.$temperatura_programadaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends temperatura_programadaCreateManyArgs>(args?: Prisma.SelectSubset<T, temperatura_programadaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends temperatura_programadaDeleteArgs>(args: Prisma.SelectSubset<T, temperatura_programadaDeleteArgs<ExtArgs>>): Prisma.Prisma__temperatura_programadaClient<runtime.Types.Result.GetResult<Prisma.$temperatura_programadaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends temperatura_programadaUpdateArgs>(args: Prisma.SelectSubset<T, temperatura_programadaUpdateArgs<ExtArgs>>): Prisma.Prisma__temperatura_programadaClient<runtime.Types.Result.GetResult<Prisma.$temperatura_programadaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends temperatura_programadaDeleteManyArgs>(args?: Prisma.SelectSubset<T, temperatura_programadaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends temperatura_programadaUpdateManyArgs>(args: Prisma.SelectSubset<T, temperatura_programadaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends temperatura_programadaUpsertArgs>(args: Prisma.SelectSubset<T, temperatura_programadaUpsertArgs<ExtArgs>>): Prisma.Prisma__temperatura_programadaClient<runtime.Types.Result.GetResult<Prisma.$temperatura_programadaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends temperatura_programadaCountArgs>(args?: Prisma.Subset<T, temperatura_programadaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Temperatura_programadaCountAggregateOutputType> : number>;
    aggregate<T extends Temperatura_programadaAggregateArgs>(args: Prisma.Subset<T, Temperatura_programadaAggregateArgs>): Prisma.PrismaPromise<GetTemperatura_programadaAggregateType<T>>;
    groupBy<T extends temperatura_programadaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: temperatura_programadaGroupByArgs['orderBy'];
    } : {
        orderBy?: temperatura_programadaGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, temperatura_programadaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTemperatura_programadaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: temperatura_programadaFieldRefs;
}
export interface Prisma__temperatura_programadaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    estancias<T extends Prisma.estanciasDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.estanciasDefaultArgs<ExtArgs>>): Prisma.Prisma__estanciasClient<runtime.Types.Result.GetResult<Prisma.$estanciasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface temperatura_programadaFieldRefs {
    readonly id: Prisma.FieldRef<"temperatura_programada", 'Int'>;
    readonly temperatura_confort: Prisma.FieldRef<"temperatura_programada", 'Decimal'>;
    readonly fecha: Prisma.FieldRef<"temperatura_programada", 'DateTime'>;
    readonly horas: Prisma.FieldRef<"temperatura_programada", 'Int'>;
    readonly minutos: Prisma.FieldRef<"temperatura_programada", 'Int'>;
    readonly segundos: Prisma.FieldRef<"temperatura_programada", 'Int'>;
    readonly codigo_estancia: Prisma.FieldRef<"temperatura_programada", 'String'>;
}
export type temperatura_programadaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.temperatura_programadaSelect<ExtArgs> | null;
    omit?: Prisma.temperatura_programadaOmit<ExtArgs> | null;
    include?: Prisma.temperatura_programadaInclude<ExtArgs> | null;
    where: Prisma.temperatura_programadaWhereUniqueInput;
};
export type temperatura_programadaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.temperatura_programadaSelect<ExtArgs> | null;
    omit?: Prisma.temperatura_programadaOmit<ExtArgs> | null;
    include?: Prisma.temperatura_programadaInclude<ExtArgs> | null;
    where: Prisma.temperatura_programadaWhereUniqueInput;
};
export type temperatura_programadaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type temperatura_programadaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type temperatura_programadaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type temperatura_programadaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.temperatura_programadaSelect<ExtArgs> | null;
    omit?: Prisma.temperatura_programadaOmit<ExtArgs> | null;
    include?: Prisma.temperatura_programadaInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.temperatura_programadaCreateInput, Prisma.temperatura_programadaUncheckedCreateInput>;
};
export type temperatura_programadaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.temperatura_programadaCreateManyInput | Prisma.temperatura_programadaCreateManyInput[];
    skipDuplicates?: boolean;
};
export type temperatura_programadaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.temperatura_programadaSelect<ExtArgs> | null;
    omit?: Prisma.temperatura_programadaOmit<ExtArgs> | null;
    include?: Prisma.temperatura_programadaInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.temperatura_programadaUpdateInput, Prisma.temperatura_programadaUncheckedUpdateInput>;
    where: Prisma.temperatura_programadaWhereUniqueInput;
};
export type temperatura_programadaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.temperatura_programadaUpdateManyMutationInput, Prisma.temperatura_programadaUncheckedUpdateManyInput>;
    where?: Prisma.temperatura_programadaWhereInput;
    limit?: number;
};
export type temperatura_programadaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.temperatura_programadaSelect<ExtArgs> | null;
    omit?: Prisma.temperatura_programadaOmit<ExtArgs> | null;
    include?: Prisma.temperatura_programadaInclude<ExtArgs> | null;
    where: Prisma.temperatura_programadaWhereUniqueInput;
    create: Prisma.XOR<Prisma.temperatura_programadaCreateInput, Prisma.temperatura_programadaUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.temperatura_programadaUpdateInput, Prisma.temperatura_programadaUncheckedUpdateInput>;
};
export type temperatura_programadaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.temperatura_programadaSelect<ExtArgs> | null;
    omit?: Prisma.temperatura_programadaOmit<ExtArgs> | null;
    include?: Prisma.temperatura_programadaInclude<ExtArgs> | null;
    where: Prisma.temperatura_programadaWhereUniqueInput;
};
export type temperatura_programadaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.temperatura_programadaWhereInput;
    limit?: number;
};
export type temperatura_programadaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.temperatura_programadaSelect<ExtArgs> | null;
    omit?: Prisma.temperatura_programadaOmit<ExtArgs> | null;
    include?: Prisma.temperatura_programadaInclude<ExtArgs> | null;
};
