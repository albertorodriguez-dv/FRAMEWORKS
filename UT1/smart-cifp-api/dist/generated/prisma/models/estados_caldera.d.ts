import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type estados_calderaModel = runtime.Types.Result.DefaultSelection<Prisma.$estados_calderaPayload>;
export type AggregateEstados_caldera = {
    _count: Estados_calderaCountAggregateOutputType | null;
    _avg: Estados_calderaAvgAggregateOutputType | null;
    _sum: Estados_calderaSumAggregateOutputType | null;
    _min: Estados_calderaMinAggregateOutputType | null;
    _max: Estados_calderaMaxAggregateOutputType | null;
};
export type Estados_calderaAvgAggregateOutputType = {
    id: number | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
};
export type Estados_calderaSumAggregateOutputType = {
    id: number | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
};
export type Estados_calderaMinAggregateOutputType = {
    id: number | null;
    estado_caldera: string | null;
    fecha: Date | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
};
export type Estados_calderaMaxAggregateOutputType = {
    id: number | null;
    estado_caldera: string | null;
    fecha: Date | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
};
export type Estados_calderaCountAggregateOutputType = {
    id: number;
    estado_caldera: number;
    fecha: number;
    horas: number;
    minutos: number;
    segundos: number;
    _all: number;
};
export type Estados_calderaAvgAggregateInputType = {
    id?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
};
export type Estados_calderaSumAggregateInputType = {
    id?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
};
export type Estados_calderaMinAggregateInputType = {
    id?: true;
    estado_caldera?: true;
    fecha?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
};
export type Estados_calderaMaxAggregateInputType = {
    id?: true;
    estado_caldera?: true;
    fecha?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
};
export type Estados_calderaCountAggregateInputType = {
    id?: true;
    estado_caldera?: true;
    fecha?: true;
    horas?: true;
    minutos?: true;
    segundos?: true;
    _all?: true;
};
export type Estados_calderaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.estados_calderaWhereInput;
    orderBy?: Prisma.estados_calderaOrderByWithRelationInput | Prisma.estados_calderaOrderByWithRelationInput[];
    cursor?: Prisma.estados_calderaWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Estados_calderaCountAggregateInputType;
    _avg?: Estados_calderaAvgAggregateInputType;
    _sum?: Estados_calderaSumAggregateInputType;
    _min?: Estados_calderaMinAggregateInputType;
    _max?: Estados_calderaMaxAggregateInputType;
};
export type GetEstados_calderaAggregateType<T extends Estados_calderaAggregateArgs> = {
    [P in keyof T & keyof AggregateEstados_caldera]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEstados_caldera[P]> : Prisma.GetScalarType<T[P], AggregateEstados_caldera[P]>;
};
export type estados_calderaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.estados_calderaWhereInput;
    orderBy?: Prisma.estados_calderaOrderByWithAggregationInput | Prisma.estados_calderaOrderByWithAggregationInput[];
    by: Prisma.Estados_calderaScalarFieldEnum[] | Prisma.Estados_calderaScalarFieldEnum;
    having?: Prisma.estados_calderaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Estados_calderaCountAggregateInputType | true;
    _avg?: Estados_calderaAvgAggregateInputType;
    _sum?: Estados_calderaSumAggregateInputType;
    _min?: Estados_calderaMinAggregateInputType;
    _max?: Estados_calderaMaxAggregateInputType;
};
export type Estados_calderaGroupByOutputType = {
    id: number;
    estado_caldera: string;
    fecha: Date | null;
    horas: number | null;
    minutos: number | null;
    segundos: number | null;
    _count: Estados_calderaCountAggregateOutputType | null;
    _avg: Estados_calderaAvgAggregateOutputType | null;
    _sum: Estados_calderaSumAggregateOutputType | null;
    _min: Estados_calderaMinAggregateOutputType | null;
    _max: Estados_calderaMaxAggregateOutputType | null;
};
export type GetEstados_calderaGroupByPayload<T extends estados_calderaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Estados_calderaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Estados_calderaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Estados_calderaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Estados_calderaGroupByOutputType[P]>;
}>>;
export type estados_calderaWhereInput = {
    AND?: Prisma.estados_calderaWhereInput | Prisma.estados_calderaWhereInput[];
    OR?: Prisma.estados_calderaWhereInput[];
    NOT?: Prisma.estados_calderaWhereInput | Prisma.estados_calderaWhereInput[];
    id?: Prisma.IntFilter<"estados_caldera"> | number;
    estado_caldera?: Prisma.StringFilter<"estados_caldera"> | string;
    fecha?: Prisma.DateTimeNullableFilter<"estados_caldera"> | Date | string | null;
    horas?: Prisma.IntNullableFilter<"estados_caldera"> | number | null;
    minutos?: Prisma.IntNullableFilter<"estados_caldera"> | number | null;
    segundos?: Prisma.IntNullableFilter<"estados_caldera"> | number | null;
};
export type estados_calderaOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    estado_caldera?: Prisma.SortOrder;
    fecha?: Prisma.SortOrderInput | Prisma.SortOrder;
    horas?: Prisma.SortOrderInput | Prisma.SortOrder;
    minutos?: Prisma.SortOrderInput | Prisma.SortOrder;
    segundos?: Prisma.SortOrderInput | Prisma.SortOrder;
    _relevance?: Prisma.estados_calderaOrderByRelevanceInput;
};
export type estados_calderaWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.estados_calderaWhereInput | Prisma.estados_calderaWhereInput[];
    OR?: Prisma.estados_calderaWhereInput[];
    NOT?: Prisma.estados_calderaWhereInput | Prisma.estados_calderaWhereInput[];
    estado_caldera?: Prisma.StringFilter<"estados_caldera"> | string;
    fecha?: Prisma.DateTimeNullableFilter<"estados_caldera"> | Date | string | null;
    horas?: Prisma.IntNullableFilter<"estados_caldera"> | number | null;
    minutos?: Prisma.IntNullableFilter<"estados_caldera"> | number | null;
    segundos?: Prisma.IntNullableFilter<"estados_caldera"> | number | null;
}, "id">;
export type estados_calderaOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    estado_caldera?: Prisma.SortOrder;
    fecha?: Prisma.SortOrderInput | Prisma.SortOrder;
    horas?: Prisma.SortOrderInput | Prisma.SortOrder;
    minutos?: Prisma.SortOrderInput | Prisma.SortOrder;
    segundos?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.estados_calderaCountOrderByAggregateInput;
    _avg?: Prisma.estados_calderaAvgOrderByAggregateInput;
    _max?: Prisma.estados_calderaMaxOrderByAggregateInput;
    _min?: Prisma.estados_calderaMinOrderByAggregateInput;
    _sum?: Prisma.estados_calderaSumOrderByAggregateInput;
};
export type estados_calderaScalarWhereWithAggregatesInput = {
    AND?: Prisma.estados_calderaScalarWhereWithAggregatesInput | Prisma.estados_calderaScalarWhereWithAggregatesInput[];
    OR?: Prisma.estados_calderaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.estados_calderaScalarWhereWithAggregatesInput | Prisma.estados_calderaScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"estados_caldera"> | number;
    estado_caldera?: Prisma.StringWithAggregatesFilter<"estados_caldera"> | string;
    fecha?: Prisma.DateTimeNullableWithAggregatesFilter<"estados_caldera"> | Date | string | null;
    horas?: Prisma.IntNullableWithAggregatesFilter<"estados_caldera"> | number | null;
    minutos?: Prisma.IntNullableWithAggregatesFilter<"estados_caldera"> | number | null;
    segundos?: Prisma.IntNullableWithAggregatesFilter<"estados_caldera"> | number | null;
};
export type estados_calderaCreateInput = {
    estado_caldera: string;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
};
export type estados_calderaUncheckedCreateInput = {
    id?: number;
    estado_caldera: string;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
};
export type estados_calderaUpdateInput = {
    estado_caldera?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type estados_calderaUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    estado_caldera?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type estados_calderaCreateManyInput = {
    id?: number;
    estado_caldera: string;
    fecha?: Date | string | null;
    horas?: number | null;
    minutos?: number | null;
    segundos?: number | null;
};
export type estados_calderaUpdateManyMutationInput = {
    estado_caldera?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type estados_calderaUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    estado_caldera?: Prisma.StringFieldUpdateOperationsInput | string;
    fecha?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    minutos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    segundos?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type estados_calderaOrderByRelevanceInput = {
    fields: Prisma.estados_calderaOrderByRelevanceFieldEnum | Prisma.estados_calderaOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type estados_calderaCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    estado_caldera?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
};
export type estados_calderaAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
};
export type estados_calderaMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    estado_caldera?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
};
export type estados_calderaMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    estado_caldera?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
};
export type estados_calderaSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    horas?: Prisma.SortOrder;
    minutos?: Prisma.SortOrder;
    segundos?: Prisma.SortOrder;
};
export type estados_calderaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    estado_caldera?: boolean;
    fecha?: boolean;
    horas?: boolean;
    minutos?: boolean;
    segundos?: boolean;
}, ExtArgs["result"]["estados_caldera"]>;
export type estados_calderaSelectScalar = {
    id?: boolean;
    estado_caldera?: boolean;
    fecha?: boolean;
    horas?: boolean;
    minutos?: boolean;
    segundos?: boolean;
};
export type estados_calderaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "estado_caldera" | "fecha" | "horas" | "minutos" | "segundos", ExtArgs["result"]["estados_caldera"]>;
export type $estados_calderaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "estados_caldera";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        estado_caldera: string;
        fecha: Date | null;
        horas: number | null;
        minutos: number | null;
        segundos: number | null;
    }, ExtArgs["result"]["estados_caldera"]>;
    composites: {};
};
export type estados_calderaGetPayload<S extends boolean | null | undefined | estados_calderaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$estados_calderaPayload, S>;
export type estados_calderaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<estados_calderaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Estados_calderaCountAggregateInputType | true;
};
export interface estados_calderaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['estados_caldera'];
        meta: {
            name: 'estados_caldera';
        };
    };
    findUnique<T extends estados_calderaFindUniqueArgs>(args: Prisma.SelectSubset<T, estados_calderaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__estados_calderaClient<runtime.Types.Result.GetResult<Prisma.$estados_calderaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends estados_calderaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, estados_calderaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__estados_calderaClient<runtime.Types.Result.GetResult<Prisma.$estados_calderaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends estados_calderaFindFirstArgs>(args?: Prisma.SelectSubset<T, estados_calderaFindFirstArgs<ExtArgs>>): Prisma.Prisma__estados_calderaClient<runtime.Types.Result.GetResult<Prisma.$estados_calderaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends estados_calderaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, estados_calderaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__estados_calderaClient<runtime.Types.Result.GetResult<Prisma.$estados_calderaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends estados_calderaFindManyArgs>(args?: Prisma.SelectSubset<T, estados_calderaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$estados_calderaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends estados_calderaCreateArgs>(args: Prisma.SelectSubset<T, estados_calderaCreateArgs<ExtArgs>>): Prisma.Prisma__estados_calderaClient<runtime.Types.Result.GetResult<Prisma.$estados_calderaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends estados_calderaCreateManyArgs>(args?: Prisma.SelectSubset<T, estados_calderaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends estados_calderaDeleteArgs>(args: Prisma.SelectSubset<T, estados_calderaDeleteArgs<ExtArgs>>): Prisma.Prisma__estados_calderaClient<runtime.Types.Result.GetResult<Prisma.$estados_calderaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends estados_calderaUpdateArgs>(args: Prisma.SelectSubset<T, estados_calderaUpdateArgs<ExtArgs>>): Prisma.Prisma__estados_calderaClient<runtime.Types.Result.GetResult<Prisma.$estados_calderaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends estados_calderaDeleteManyArgs>(args?: Prisma.SelectSubset<T, estados_calderaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends estados_calderaUpdateManyArgs>(args: Prisma.SelectSubset<T, estados_calderaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends estados_calderaUpsertArgs>(args: Prisma.SelectSubset<T, estados_calderaUpsertArgs<ExtArgs>>): Prisma.Prisma__estados_calderaClient<runtime.Types.Result.GetResult<Prisma.$estados_calderaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends estados_calderaCountArgs>(args?: Prisma.Subset<T, estados_calderaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Estados_calderaCountAggregateOutputType> : number>;
    aggregate<T extends Estados_calderaAggregateArgs>(args: Prisma.Subset<T, Estados_calderaAggregateArgs>): Prisma.PrismaPromise<GetEstados_calderaAggregateType<T>>;
    groupBy<T extends estados_calderaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: estados_calderaGroupByArgs['orderBy'];
    } : {
        orderBy?: estados_calderaGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, estados_calderaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEstados_calderaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: estados_calderaFieldRefs;
}
export interface Prisma__estados_calderaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface estados_calderaFieldRefs {
    readonly id: Prisma.FieldRef<"estados_caldera", 'Int'>;
    readonly estado_caldera: Prisma.FieldRef<"estados_caldera", 'String'>;
    readonly fecha: Prisma.FieldRef<"estados_caldera", 'DateTime'>;
    readonly horas: Prisma.FieldRef<"estados_caldera", 'Int'>;
    readonly minutos: Prisma.FieldRef<"estados_caldera", 'Int'>;
    readonly segundos: Prisma.FieldRef<"estados_caldera", 'Int'>;
}
export type estados_calderaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_calderaSelect<ExtArgs> | null;
    omit?: Prisma.estados_calderaOmit<ExtArgs> | null;
    where: Prisma.estados_calderaWhereUniqueInput;
};
export type estados_calderaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_calderaSelect<ExtArgs> | null;
    omit?: Prisma.estados_calderaOmit<ExtArgs> | null;
    where: Prisma.estados_calderaWhereUniqueInput;
};
export type estados_calderaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_calderaSelect<ExtArgs> | null;
    omit?: Prisma.estados_calderaOmit<ExtArgs> | null;
    where?: Prisma.estados_calderaWhereInput;
    orderBy?: Prisma.estados_calderaOrderByWithRelationInput | Prisma.estados_calderaOrderByWithRelationInput[];
    cursor?: Prisma.estados_calderaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Estados_calderaScalarFieldEnum | Prisma.Estados_calderaScalarFieldEnum[];
};
export type estados_calderaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_calderaSelect<ExtArgs> | null;
    omit?: Prisma.estados_calderaOmit<ExtArgs> | null;
    where?: Prisma.estados_calderaWhereInput;
    orderBy?: Prisma.estados_calderaOrderByWithRelationInput | Prisma.estados_calderaOrderByWithRelationInput[];
    cursor?: Prisma.estados_calderaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Estados_calderaScalarFieldEnum | Prisma.Estados_calderaScalarFieldEnum[];
};
export type estados_calderaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_calderaSelect<ExtArgs> | null;
    omit?: Prisma.estados_calderaOmit<ExtArgs> | null;
    where?: Prisma.estados_calderaWhereInput;
    orderBy?: Prisma.estados_calderaOrderByWithRelationInput | Prisma.estados_calderaOrderByWithRelationInput[];
    cursor?: Prisma.estados_calderaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Estados_calderaScalarFieldEnum | Prisma.Estados_calderaScalarFieldEnum[];
};
export type estados_calderaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_calderaSelect<ExtArgs> | null;
    omit?: Prisma.estados_calderaOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.estados_calderaCreateInput, Prisma.estados_calderaUncheckedCreateInput>;
};
export type estados_calderaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.estados_calderaCreateManyInput | Prisma.estados_calderaCreateManyInput[];
    skipDuplicates?: boolean;
};
export type estados_calderaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_calderaSelect<ExtArgs> | null;
    omit?: Prisma.estados_calderaOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.estados_calderaUpdateInput, Prisma.estados_calderaUncheckedUpdateInput>;
    where: Prisma.estados_calderaWhereUniqueInput;
};
export type estados_calderaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.estados_calderaUpdateManyMutationInput, Prisma.estados_calderaUncheckedUpdateManyInput>;
    where?: Prisma.estados_calderaWhereInput;
    limit?: number;
};
export type estados_calderaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_calderaSelect<ExtArgs> | null;
    omit?: Prisma.estados_calderaOmit<ExtArgs> | null;
    where: Prisma.estados_calderaWhereUniqueInput;
    create: Prisma.XOR<Prisma.estados_calderaCreateInput, Prisma.estados_calderaUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.estados_calderaUpdateInput, Prisma.estados_calderaUncheckedUpdateInput>;
};
export type estados_calderaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_calderaSelect<ExtArgs> | null;
    omit?: Prisma.estados_calderaOmit<ExtArgs> | null;
    where: Prisma.estados_calderaWhereUniqueInput;
};
export type estados_calderaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.estados_calderaWhereInput;
    limit?: number;
};
export type estados_calderaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.estados_calderaSelect<ExtArgs> | null;
    omit?: Prisma.estados_calderaOmit<ExtArgs> | null;
};
