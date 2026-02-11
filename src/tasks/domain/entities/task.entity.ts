export class Task {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly description: string,
    public readonly creatorId: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}
}
