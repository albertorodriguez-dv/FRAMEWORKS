import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type lecturasModel = runtime.Types.Result.DefaultSelection<Prisma.$lecturasPayload>;
export type AggregateLecturas = {
    _count: LecturasCountAggregateOutputType | null;
    _avg: LecturasAvgAggregateOutputType | null;
    _sum: LecturasSumAggregateOutputType | null;
    _min: LecturasMinAggregateOutputType | null;
    _max: LecturasMaxAggregateOutputType | null;
};
export type LecturasAvgAggregateOutputType = {
    id: number | null;
    temperatura_aula: runtime.Decimal | null;
    humedad_aula: runtime.Decimal | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
};
export type LecturasSumAggregateOutputType = {
    id: number | null;
    temperatura_aula: runtime.Decimal | null;
    humedad_aula: runtime.Decimal | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
};
export type LecturasMinAggregateOutputType = {
    id: number | null;
    temperatura_aula: runtime.Decimal | null;
    humedad_aula: runtime.Decimal | null;
    fecha: Date | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
    fecha_hora: Date | null;
    codigo_estancia: string | null;
};
export type LecturasMaxAggregateOutputType = {
    id: number | null;
    temperatura_aula: runtime.Decimal | null;
    humedad_aula: runtime.Decimal | null;
    fecha: Date | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
    fecha_hora: Date | null;
    codigo_estancia: string | null;
};
export type LecturasCountAggregateOutputType = {
    id: number;
    temperatura_aula: number;
    humedad_aula: number;
    fecha: number;
    horas: number;
    minutos: number;
    segundos: number;
    fecha_hora: number;
    codigo_estancia: number;
    _all: number;
};
export type LecturasAvgAggregateInputType = {
    id?: true;
    temperatura_aula?: true;
    humedad_aula?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
};
export type LecturasSumAggregateInputType = {
    id?: true;
    temperatura_aula?: true;
    humedad_aula?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
};
export type LecturasMinAggregateInputType = {
    id?: true;
    temperatura_aula?: true;
    humedad_aula?: true;
    fecha?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
    fecha_hora?: true;
    codigo_estancia?: true;
};
export type LecturasMaxAggregateInputType = {
    id?: true;
    temperatura_aula?: true;
    humedad_aula?: true;
    fecha?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
    fecha_hora?: true;
    codigo_estancia?: true;
};
export type LecturasCountAggregateInputType = {
    id?: true;
    temperatura_aula?: true;
    humedad_aula?: true;
    fecha?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
    fecha_hora?: true;
    codigo_estancia?: true;
    _all?: true;
};
export type LecturasAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.lecturasWhereInput;
    orderBy?: Prisma.lecturasOrderByWithRelationInput | Prisma.lecturasOrderByWithRelationInput[];
    cursor?: Prisma.lecturasWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | LecturasCountAggregateInputType;
    _avg?: LecturasAvgAggregateInputType;
    _sum?: LecturasSumAggregateInputType;
    _min?: LecturasMinAggregateInputType;
    _max?: LecturasMaxAggregateInputType;
};
export type GetLecturasAggregateType<T extends LecturasAggregateArgs> = {
    [P in keyof T & keyof AggregateLecturas]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLecturas[P]> : Prisma.GetScalarType<T[P], AggregateLecturas[P]>;
};
export type lecturasGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.lecturasWhereInput;
    orderBy?: Prisma.lecturasOrderByWithAggregationInput | Prisma.lecturasOrderByWithAggregationInput[];
    by: Prisma.LecturasScalarFieldEnum[] | Prisma.LecturasScalarFieldEnum;
    having?: Prisma.lecturasScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LecturasCountAggregateInputType | true;
    _avg?: LecturasAvgAggregateInputType;
    _sum?: LecturasSumAggregateInputType;
    _min?: LecturasMinAggregateInputType;
    _max?: LecturasMaxAggregateInputType;
};
export type LecturasGroupByOutputType = {
    id: number;
    temperatura_aula: runtime.Decimal | null;
    humedad_aula: runtime.Decimal | null;
    fecha: Date | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
    fecha_hora: Date | null;
    codigo_estancia: string;
    _count: LecturasCountAggregateOutputType | null;
    _avg: LecturasAvgAggregateOutputType | null;
    _sum: LecturasSumAggregateOutputType | null;
    _min: LecturasMinAggregateOutputType | null;
    _max: LecturasMaxAggregateOutputType | null;
};
export type GetLecturasGroupByPayload<T extends lecturasGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LecturasGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LecturasGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LecturasGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LecturasGroupByOutputType[P]>;
}>>;
export type lecturasWhereInput = {
    AND?: Prisma.lecturasWhereInput | Prisma.lecturasWhereInput[];
    OR?: Prisma.lecturasWhereInput[];
    NOT?: Prisma.lecturasWhereInput | Prisma.lecturasWhereInput[];
    id?: Prisma.IntFilter<"lecturas"> | number;
    temperatura_aula?: Prisma.DecimalNullableFilter<"lecturas"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: Prisma.DecimalNullableFilter<"lecturas"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.DateTimeNullableFilter<"lecturas"> | Date | string | null;
    horas?: Prisma.IntNullableFilter<"lecturas"> | number | null;
    minutos?: Prisma.IntNullableFilter<"lecturas"> | number | null;
    segundos?: Prisma.IntNullableFilter<"lecturas"> | number | null;
    fecha_hora?: Prisma.DateTimeNullableFilter<"lecturas"> | Date | string | null;
    codigo_estancia?: Prisma.StringFilter<"lecturas"> | string;
    estancias?: Prisma.XOR<Prisma.EstanciasScalarRelationFilter, Prisma.estanciasWhereInput>;
};
export type lecturasOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    temperatura_aula?: Prisma.SortOrderInput | Prisma.SortOrder;
    humedad_aula?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha?: Prisma.SortOrderInput | Prisma.SortOrder;
    horas?: Prisma.SortOrderInput | Prisma.SortOrder;
    minutos?: Prisma.SortOrderInput | Prisma.SortOrder;
    segundos?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_hora?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
    estancias?: Prisma.estanciasOrderByWithRelationInput;
    _relevance?: Prisma.lecturasOrderByRelevanceInput;
};
export type lecturasWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.lecturasWhereInput | Prisma.lecturasWhereInput[];
    OR?: Prisma.lecturasWhereInput[];
    NOT?: Prisma.lecturasWhereInput | Prisma.lecturasWhereInput[];
    temperatura_aula?: Prisma.DecimalNullableFilter<"lecturas"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: Prisma.DecimalNullableFilter<"lecturas"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.DateTimeNullableFilter<"lecturas"> | Date | string | null;
    horas?: Prisma.IntNullableFilter<"lecturas"> | number | null;
    minutos?: Prisma.IntNullableFilter<"lecturas"> | number | null;
    segundos?: Prisma.IntNullableFilter<"lecturas"> | number | null;
    fecha_hora?: Prisma.DateTimeNullableFilter<"lecturas"> | Date | string | null;
    codigo_estancia?: Prisma.StringFilter<"lecturas"> | string;
    estancias?: Prisma.XOR<Prisma.EstanciasScalarRelationFilter, Prisma.estanciasWhereInput>;
}, "id">;
export type lecturasOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    temperatura_aula?: Prisma.SortOrderInput | Prisma.SortOrder;
    humedad_aula?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha?: Prisma.SortOrderInput | Prisma.SortOrder;
    horas?: Prisma.SortOrderInput | Prisma.SortOrder;
    minutos?: Prisma.SortOrderInput | Prisma.SortOrder;
    segundos?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_hora?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
    _count?: Prisma.lecturasCountOrderByAggregateInput;
    _avg?: Prisma.lecturasAvgOrderByAggregateInput;
    _max?: Prisma.lecturasMaxOrderByAggregateInput;
    _min?: Prisma.lecturasMinOrderByAggregateInput;
    _sum?: Prisma.lecturasSumOrderByAggregateInput;
};
export type lecturasScalarWhereWithAggregatesInput = {
    AND?: Prisma.lecturasScalarWhereWithAggregatesInput | Prisma.lecturasScalarWhereWithAggregatesInput[];
    OR?: Prisma.lecturasScalarWhereWithAggregatesInput[];
    NOT?: Prisma.lecturasScalarWhereWithAggregatesInput | Prisma.lecturasScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"lecturas"> | number;
    temperatura_aula?: Prisma.DecimalNullableWithAggregatesFilter<"lecturas"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: Prisma.DecimalNullableWithAggregatesFilter<"lecturas"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.DateTimeNullableWithAggregatesFilter<"lecturas"> | Date | string | null;
    horas?: Prisma.IntNullableWithAggregatesFilter<"lecturas"> | number | null;
    minutos?: Prisma.IntNullableWithAggregatesFilter<"lecturas"> | number | null;
    segundos?: Prisma.IntNullableWithAggregatesFilter<"lecturas"> | number | null;
    fecha_hora?: Prisma.DateTimeNullableWithAggregatesFilter<"lecturas"> | Date | string | null;
    codigo_estancia?: Prisma.StringWithAggregatesFilter<"lecturas"> | string;
};
export type lecturasCreateInput = {
    temperatura_aula?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
    fecha_hora?: Date | string | null;
    estancias: Prisma.estanciasCreateNestedOneWithoutLecturasInput;
};
export type lecturasUncheckedCreateInput = {
    id?: number;
    temperatura_aula?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
    fecha_hora?: Date | string | null;
    codigo_estancia: string;
};
export type lecturasUpdateInput = {
    temperatura_aula?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_hora?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estancias?: Prisma.estanciasUpdateOneRequiredWithoutLecturasNestedInput;
};
export type lecturasUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    temperatura_aula?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_hora?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type lecturasCreateManyInput = {
    id?: number;
    temperatura_aula?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
    fecha_hora?: Date | string | null;
    codigo_estancia: string;
};
export type lecturasUpdateManyMutationInput = {
    temperatura_aula?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_hora?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type lecturasUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    temperatura_aula?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_hora?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    codigo_estancia?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type LecturasListRelationFilter = {
    every?: Prisma.lecturasWhereInput;
    some?: Prisma.lecturasWhereInput;
    none?: Prisma.lecturasWhereInput;
};
export type lecturasOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type lecturasOrderByRelevanceInput = {
    fields: Prisma.lecturasOrderByRelevanceFieldEnum | Prisma.lecturasOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type lecturasCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura_aula?: Prisma.SortOrder;
    humedad_aula?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
    fecha_hora?: Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
};
export type lecturasAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura_aula?: Prisma.SortOrder;
    humedad_aula?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
};
export type lecturasMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura_aula?: Prisma.SortOrder;
    humedad_aula?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
    fecha_hora?: Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
};
export type lecturasMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura_aula?: Prisma.SortOrder;
    humedad_aula?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
    fecha_hora?: Prisma.SortOrder;
    codigo_estancia?: Prisma.SortOrder;
};
export type lecturasSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    temperatura_aula?: Prisma.SortOrder;
    humedad_aula?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
};
export type lecturasCreateNestedManyWithoutEstanciasInput = {
    create?: Prisma.XOR<Prisma.lecturasCreateWithoutEstanciasInput, Prisma.lecturasUncheckedCreateWithoutEstanciasInput> | Prisma.lecturasCreateWithoutEstanciasInput[] | Prisma.lecturasUncheckedCreateWithoutEstanciasInput[];
    connectOrCreate?: Prisma.lecturasCreateOrConnectWithoutEstanciasInput | Prisma.lecturasCreateOrConnectWithoutEstanciasInput[];
    createMany?: Prisma.lecturasCreateManyEstanciasInputEnvelope;
    connect?: Prisma.lecturasWhereUniqueInput | Prisma.lecturasWhereUniqueInput[];
};
export type lecturasUncheckedCreateNestedManyWithoutEstanciasInput = {
    create?: Prisma.XOR<Prisma.lecturasCreateWithoutEstanciasInput, Prisma.lecturasUncheckedCreateWithoutEstanciasInput> | Prisma.lecturasCreateWithoutEstanciasInput[] | Prisma.lecturasUncheckedCreateWithoutEstanciasInput[];
    connectOrCreate?: Prisma.lecturasCreateOrConnectWithoutEstanciasInput | Prisma.lecturasCreateOrConnectWithoutEstanciasInput[];
    createMany?: Prisma.lecturasCreateManyEstanciasInputEnvelope;
    connect?: Prisma.lecturasWhereUniqueInput | Prisma.lecturasWhereUniqueInput[];
};
export type lecturasUpdateManyWithoutEstanciasNestedInput = {
    create?: Prisma.XOR<Prisma.lecturasCreateWithoutEstanciasInput, Prisma.lecturasUncheckedCreateWithoutEstanciasInput> | Prisma.lecturasCreateWithoutEstanciasInput[] | Prisma.lecturasUncheckedCreateWithoutEstanciasInput[];
    connectOrCreate?: Prisma.lecturasCreateOrConnectWithoutEstanciasInput | Prisma.lecturasCreateOrConnectWithoutEstanciasInput[];
    upsert?: Prisma.lecturasUpsertWithWhereUniqueWithoutEstanciasInput | Prisma.lecturasUpsertWithWhereUniqueWithoutEstanciasInput[];
    createMany?: Prisma.lecturasCreateManyEstanciasInputEnvelope;
    set?: Prisma.lecturasWhereUniqueInput | Prisma.lecturasWhereUniqueInput[];
    disconnect?: Prisma.lecturasWhereUniqueInput | Prisma.lecturasWhereUniqueInput[];
    delete?: Prisma.lecturasWhereUniqueInput | Prisma.lecturasWhereUniqueInput[];
    connect?: Prisma.lecturasWhereUniqueInput | Prisma.lecturasWhereUniqueInput[];
    update?: Prisma.lecturasUpdateWithWhereUniqueWithoutEstanciasInput | Prisma.lecturasUpdateWithWhereUniqueWithoutEstanciasInput[];
    updateMany?: Prisma.lecturasUpdateManyWithWhereWithoutEstanciasInput | Prisma.lecturasUpdateManyWithWhereWithoutEstanciasInput[];
    deleteMany?: Prisma.lecturasScalarWhereInput | Prisma.lecturasScalarWhereInput[];
};
export type lecturasUncheckedUpdateManyWithoutEstanciasNestedInput = {
    create?: Prisma.XOR<Prisma.lecturasCreateWithoutEstanciasInput, Prisma.lecturasUncheckedCreateWithoutEstanciasInput> | Prisma.lecturasCreateWithoutEstanciasInput[] | Prisma.lecturasUncheckedCreateWithoutEstanciasInput[];
    connectOrCreate?: Prisma.lecturasCreateOrConnectWithoutEstanciasInput | Prisma.lecturasCreateOrConnectWithoutEstanciasInput[];
    upsert?: Prisma.lecturasUpsertWithWhereUniqueWithoutEstanciasInput | Prisma.lecturasUpsertWithWhereUniqueWithoutEstanciasInput[];
    createMany?: Prisma.lecturasCreateManyEstanciasInputEnvelope;
    set?: Prisma.lecturasWhereUniqueInput | Prisma.lecturasWhereUniqueInput[];
    disconnect?: Prisma.lecturasWhereUniqueInput | Prisma.lecturasWhereUniqueInput[];
    delete?: Prisma.lecturasWhereUniqueInput | Prisma.lecturasWhereUniqueInput[];
    connect?: Prisma.lecturasWhereUniqueInput | Prisma.lecturasWhereUniqueInput[];
    update?: Prisma.lecturasUpdateWithWhereUniqueWithoutEstanciasInput | Prisma.lecturasUpdateWithWhereUniqueWithoutEstanciasInput[];
    updateMany?: Prisma.lecturasUpdateManyWithWhereWithoutEstanciasInput | Prisma.lecturasUpdateManyWithWhereWithoutEstanciasInput[];
    deleteMany?: Prisma.lecturasScalarWhereInput | Prisma.lecturasScalarWhereInput[];
};
export type lecturasCreateWithoutEstanciasInput = {
    temperatura_aula?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
    fecha_hora?: Date | string | null;
};
export type lecturasUncheckedCreateWithoutEstanciasInput = {
    id?: number;
    temperatura_aula?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
    fecha_hora?: Date | string | null;
};
export type lecturasCreateOrConnectWithoutEstanciasInput = {
    where: Prisma.lecturasWhereUniqueInput;
    create: Prisma.XOR<Prisma.lecturasCreateWithoutEstanciasInput, Prisma.lecturasUncheckedCreateWithoutEstanciasInput>;
};
export type lecturasCreateManyEstanciasInputEnvelope = {
    data: Prisma.lecturasCreateManyEstanciasInput | Prisma.lecturasCreateManyEstanciasInput[];
    skipDuplicates?: boolean;
};
export type lecturasUpsertWithWhereUniqueWithoutEstanciasInput = {
    where: Prisma.lecturasWhereUniqueInput;
    update: Prisma.XOR<Prisma.lecturasUpdateWithoutEstanciasInput, Prisma.lecturasUncheckedUpdateWithoutEstanciasInput>;
    create: Prisma.XOR<Prisma.lecturasCreateWithoutEstanciasInput, Prisma.lecturasUncheckedCreateWithoutEstanciasInput>;
};
export type lecturasUpdateWithWhereUniqueWithoutEstanciasInput = {
    where: Prisma.lecturasWhereUniqueInput;
    data: Prisma.XOR<Prisma.lecturasUpdateWithoutEstanciasInput, Prisma.lecturasUncheckedUpdateWithoutEstanciasInput>;
};
export type lecturasUpdateManyWithWhereWithoutEstanciasInput = {
    where: Prisma.lecturasScalarWhereInput;
    data: Prisma.XOR<Prisma.lecturasUpdateManyMutationInput, Prisma.lecturasUncheckedUpdateManyWithoutEstanciasInput>;
};
export type lecturasScalarWhereInput = {
    AND?: Prisma.lecturasScalarWhereInput | Prisma.lecturasScalarWhereInput[];
    OR?: Prisma.lecturasScalarWhereInput[];
    NOT?: Prisma.lecturasScalarWhereInput | Prisma.lecturasScalarWhereInput[];
    id?: Prisma.IntFilter<"lecturas"> | number;
    temperatura_aula?: Prisma.DecimalNullableFilter<"lecturas"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: Prisma.DecimalNullableFilter<"lecturas"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.DateTimeNullableFilter<"lecturas"> | Date | string | null;
    horas?: Prisma.IntNullableFilter<"lecturas"> | number | null;
    minutos?: Prisma.IntNullableFilter<"lecturas"> | number | null;
    segundos?: Prisma.IntNullableFilter<"lecturas"> | number | null;
    fecha_hora?: Prisma.DateTimeNullableFilter<"lecturas"> | Date | string | null;
    codigo_estancia?: Prisma.StringFilter<"lecturas"> | string;
};
export type lecturasCreateManyEstanciasInput = {
    id?: number;
    temperatura_aula?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
    fecha_hora?: Date | string | null;
};
export type lecturasUpdateWithoutEstanciasInput = {
    temperatura_aula?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_hora?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type lecturasUncheckedUpdateWithoutEstanciasInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    temperatura_aula?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_hora?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type lecturasUncheckedUpdateManyWithoutEstanciasInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    temperatura_aula?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    humedad_aula?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_hora?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type lecturasSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    temperatura_aula?: boolean;
    humedad_aula?: boolean;
    fecha?: boolean;
    horas?: boolean;
    minutos?: boolean;
    segundos?: boolean;
    fecha_hora?: boolean;
    codigo_estancia?: boolean;
    estancias?: boolean | Prisma.estanciasDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["lecturas"]>;
export type lecturasSelectScalar = {
    id?: boolean;
    temperatura_aula?: boolean;
    humedad_aula?: boolean;
    fecha?: boolean;
    horas?: boolean;
    minutos?: boolean;
    segundos?: boolean;
    fecha_hora?: boolean;
    codigo_estancia?: boolean;
};
export type lecturasOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "temperatura_aula" | "humedad_aula" | "fecha" | "horas" | "minutos" | "segundos" | "fecha_hora" | "codigo_estancia", ExtArgs["result"]["lecturas"]>;
export type lecturasInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    estancias?: boolean | Prisma.estanciasDefaultArgs<ExtArgs>;
};
export type $lecturasPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "lecturas";
    objects: {
        estancias: Prisma.$estanciasPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        temperatura_aula: runtime.Decimal | null;
        humedad_aula: runtime.Decimal | null;
        fecha: Date | null;
        horas: number | null;
        minutos: number | null;
        segundos: number | null;
        fecha_hora: Date | null;
        codigo_estancia: string;
    }, ExtArgs["result"]["lecturas"]>;
    composites: {};
};
export type lecturasGetPayload<S extends boolean | null | undefined | lecturasDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$lecturasPayload, S>;
export type lecturasCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<lecturasFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LecturasCountAggregateInputType | true;
};
export interface lecturasDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['lecturas'];
        meta: {
            name: 'lecturas';
        };
    };
    findUnique<T extends lecturasFindUniqueArgs>(args: Prisma.SelectSubset<T, lecturasFindUniqueArgs<ExtArgs>>): Prisma.Prisma__lecturasClient<runtime.Types.Result.GetResult<Prisma.$lecturasPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends lecturasFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, lecturasFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__lecturasClient<runtime.Types.Result.GetResult<Prisma.$lecturasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends lecturasFindFirstArgs>(args?: Prisma.SelectSubset<T, lecturasFindFirstArgs<ExtArgs>>): Prisma.Prisma__lecturasClient<runtime.Types.Result.GetResult<Prisma.$lecturasPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends lecturasFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, lecturasFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__lecturasClient<runtime.Types.Result.GetResult<Prisma.$lecturasPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends lecturasFindManyArgs>(args?: Prisma.SelectSubset<T, lecturasFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$lecturasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends lecturasCreateArgs>(args: Prisma.SelectSubset<T, lecturasCreateArgs<ExtArgs>>): Prisma.Prisma__lecturasClient<runtime.Types.Result.GetResult<Prisma.$lecturasPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends lecturasCreateManyArgs>(args?: Prisma.SelectSubset<T, lecturasCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends lecturasDeleteArgs>(args: Prisma.SelectSubset<T, lecturasDeleteArgs<ExtArgs>>): Prisma.Prisma__lecturasClient<runtime.Types.Result.GetResult<Prisma.$lecturasPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends lecturasUpdateArgs>(args: Prisma.SelectSubset<T, lecturasUpdateArgs<ExtArgs>>): Prisma.Prisma__lecturasClient<runtime.Types.Result.GetResult<Prisma.$lecturasPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends lecturasDeleteManyArgs>(args?: Prisma.SelectSubset<T, lecturasDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends lecturasUpdateManyArgs>(args: Prisma.SelectSubset<T, lecturasUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends lecturasUpsertArgs>(args: Prisma.SelectSubset<T, lecturasUpsertArgs<ExtArgs>>): Prisma.Prisma__lecturasClient<runtime.Types.Result.GetResult<Prisma.$lecturasPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends lecturasCountArgs>(args?: Prisma.Subset<T, lecturasCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LecturasCountAggregateOutputType> : number>;
    aggregate<T extends LecturasAggregateArgs>(args: Prisma.Subset<T, LecturasAggregateArgs>): Prisma.PrismaPromise<GetLecturasAggregateType<T>>;
    groupBy<T extends lecturasGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: lecturasGroupByArgs['orderBy'];
    } : {
        orderBy?: lecturasGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, lecturasGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLecturasGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: lecturasFieldRefs;
}
export interface Prisma__lecturasClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    estancias<T extends Prisma.estanciasDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.estanciasDefaultArgs<ExtArgs>>): Prisma.Prisma__estanciasClient<runtime.Types.Result.GetResult<Prisma.$estanciasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface lecturasFieldRefs {
    readonly id: Prisma.FieldRef<"lecturas", 'Int'>;
    readonly temperatura_aula: Prisma.FieldRef<"lecturas", 'Decimal'>;
    readonly humedad_aula: Prisma.FieldRef<"lecturas", 'Decimal'>;
    readonly fecha: Prisma.FieldRef<"lecturas", 'DateTime'>;
    readonly horas: Prisma.FieldRef<"lecturas", 'Int'>;
    readonly minutos: Prisma.FieldRef<"lecturas", 'Int'>;
    readonly segundos: Prisma.FieldRef<"lecturas", 'Int'>;
    readonly fecha_hora: Prisma.FieldRef<"lecturas", 'DateTime'>;
    readonly codigo_estancia: Prisma.FieldRef<"lecturas", 'String'>;
}
export type lecturasFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.lecturasSelect<ExtArgs> | null;
    omit?: Prisma.lecturasOmit<ExtArgs> | null;
    include?: Prisma.lecturasInclude<ExtArgs> | null;
    where: Prisma.lecturasWhereUniqueInput;
};
export type lecturasFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.lecturasSelect<ExtArgs> | null;
    omit?: Prisma.lecturasOmit<ExtArgs> | null;
    include?: Prisma.lecturasInclude<ExtArgs> | null;
    where: Prisma.lecturasWhereUniqueInput;
};
export type lecturasFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type lecturasFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type lecturasFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type lecturasCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.lecturasSelect<ExtArgs> | null;
    omit?: Prisma.lecturasOmit<ExtArgs> | null;
    include?: Prisma.lecturasInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.lecturasCreateInput, Prisma.lecturasUncheckedCreateInput>;
};
export type lecturasCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.lecturasCreateManyInput | Prisma.lecturasCreateManyInput[];
    skipDuplicates?: boolean;
};
export type lecturasUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.lecturasSelect<ExtArgs> | null;
    omit?: Prisma.lecturasOmit<ExtArgs> | null;
    include?: Prisma.lecturasInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.lecturasUpdateInput, Prisma.lecturasUncheckedUpdateInput>;
    where: Prisma.lecturasWhereUniqueInput;
};
export type lecturasUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.lecturasUpdateManyMutationInput, Prisma.lecturasUncheckedUpdateManyInput>;
    where?: Prisma.lecturasWhereInput;
    limit?: number;
};
export type lecturasUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.lecturasSelect<ExtArgs> | null;
    omit?: Prisma.lecturasOmit<ExtArgs> | null;
    include?: Prisma.lecturasInclude<ExtArgs> | null;
    where: Prisma.lecturasWhereUniqueInput;
    create: Prisma.XOR<Prisma.lecturasCreateInput, Prisma.lecturasUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.lecturasUpdateInput, Prisma.lecturasUncheckedUpdateInput>;
};
export type lecturasDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.lecturasSelect<ExtArgs> | null;
    omit?: Prisma.lecturasOmit<ExtArgs> | null;
    include?: Prisma.lecturasInclude<ExtArgs> | null;
    where: Prisma.lecturasWhereUniqueInput;
};
export type lecturasDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.lecturasWhereInput;
    limit?: number;
};
export type lecturasDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.lecturasSelect<ExtArgs> | null;
    omit?: Prisma.lecturasOmit<ExtArgs> | null;
    include?: Prisma.lecturasInclude<ExtArgs> | null;
};
