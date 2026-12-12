export interface CrudService<T, CreateInput = Partial<T>, UpdateInput = Partial<T>> {
  list(): Promise<T[]>;
  get(id: string): Promise<T>;
  create(input: CreateInput): Promise<T>;
  update(id: string, input: UpdateInput): Promise<T>;
  remove(id: string): Promise<void>;
}
