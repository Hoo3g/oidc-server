import { prisma } from '../config/database.js';

/**
 * Prisma adapter cho oidc-provider
 */
class PrismaAdapter {
  constructor(name) {
    this.name = name;
  }

  async upsert(id, payload, expiresIn) {
    const data = {
      id,
      name: this.name,
      payload,
      grantId: payload.grantId,
      uid: payload.uid,
      expiresAt: expiresIn ? new Date(Date.now() + expiresIn * 1000) : null,
    };

    await prisma.oidcRecord.upsert({
      where: { id },
      create: data,
      update: data,
    });
  }

  async find(id) {
    const record = await prisma.oidcRecord.findUnique({ where: { id } });
    return record?.payload;
  }

  async findByUid(uid) {
    const record = await prisma.oidcRecord.findFirst({ where: { uid } });
    return record?.payload;
  }

  async findByGrantId(grantId) {
    const records = await prisma.oidcRecord.findMany({ where: { grantId } });
    return records.map(r => r.payload);
  }

  async destroy(id) {
    await prisma.oidcRecord.delete({ where: { id } }).catch(() => {});
  }

  async revokeByGrantId(grantId) {
    await prisma.oidcRecord.deleteMany({ where: { grantId } });
  }

  async consume(id) {
    const record = await prisma.oidcRecord.findUnique({ where: { id } });
    if (!record) return;
    const payload = { ...record.payload, consumed: Math.floor(Date.now() / 1000) };
    await prisma.oidcRecord.update({ where: { id }, data: { payload } });
  }
}

export default PrismaAdapter;
