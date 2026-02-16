import pako from 'pako';

// ─── NBT Tag Types ────────────────────────────────────────────
const TAG = {
    END: 0,
    BYTE: 1,
    SHORT: 2,
    INT: 3,
    LONG: 4,
    FLOAT: 5,
    DOUBLE: 6,
    BYTE_ARRAY: 7,
    STRING: 8,
    LIST: 9,
    COMPOUND: 10,
    INT_ARRAY: 11,
    LONG_ARRAY: 12,
} as const;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type NbtValue = any;

/**
 * Simple cursor-based reader over a DataView.
 */
class NbtReader {
    private view: DataView;
    private offset: number;

    constructor(buffer: ArrayBuffer) {
        this.view = new DataView(buffer);
        this.offset = 0;
    }

    readByte(): number {
        const v = this.view.getInt8(this.offset);
        this.offset += 1;
        return v;
    }

    readUByte(): number {
        const v = this.view.getUint8(this.offset);
        this.offset += 1;
        return v;
    }

    readShort(): number {
        const v = this.view.getInt16(this.offset, false); // big-endian
        this.offset += 2;
        return v;
    }

    readInt(): number {
        const v = this.view.getInt32(this.offset, false);
        this.offset += 4;
        return v;
    }

    readLong(): bigint {
        const v = this.view.getBigInt64(this.offset, false);
        this.offset += 8;
        return v;
    }

    readFloat(): number {
        const v = this.view.getFloat32(this.offset, false);
        this.offset += 4;
        return v;
    }

    readDouble(): number {
        const v = this.view.getFloat64(this.offset, false);
        this.offset += 8;
        return v;
    }

    readString(): string {
        const length = this.view.getUint16(this.offset, false);
        this.offset += 2;
        const bytes = new Uint8Array(this.view.buffer, this.offset, length);
        this.offset += length;
        return new TextDecoder('utf-8').decode(bytes);
    }

    readTag(tagType: number): NbtValue {
        switch (tagType) {
            case TAG.BYTE:
                return this.readByte();
            case TAG.SHORT:
                return this.readShort();
            case TAG.INT:
                return this.readInt();
            case TAG.LONG:
                return this.readLong();
            case TAG.FLOAT:
                return this.readFloat();
            case TAG.DOUBLE:
                return this.readDouble();
            case TAG.BYTE_ARRAY: {
                const len = this.readInt();
                const arr = new Int8Array(len);
                for (let i = 0; i < len; i++) arr[i] = this.readByte();
                return arr;
            }
            case TAG.STRING:
                return this.readString();
            case TAG.LIST: {
                const itemType = this.readUByte();
                const len = this.readInt();
                const list: NbtValue[] = [];
                for (let i = 0; i < len; i++) {
                    list.push(this.readTag(itemType));
                }
                return list;
            }
            case TAG.COMPOUND: {
                const compound: Record<string, NbtValue> = {};
                while (true) {
                    const type = this.readUByte();
                    if (type === TAG.END) break;
                    const name = this.readString();
                    compound[name] = this.readTag(type);
                }
                return compound;
            }
            case TAG.INT_ARRAY: {
                const len = this.readInt();
                const arr = new Int32Array(len);
                for (let i = 0; i < len; i++) arr[i] = this.readInt();
                return arr;
            }
            case TAG.LONG_ARRAY: {
                const len = this.readInt();
                const arr = new BigInt64Array(len);
                for (let i = 0; i < len; i++) arr[i] = this.readLong();
                return arr;
            }
            default:
                throw new Error(`Unknown NBT tag type: ${tagType}`);
        }
    }
}

export interface NbtRoot {
    name: string;
    value: Record<string, NbtValue>;
}

/**
 * Parse a gzip-compressed NBT file from an ArrayBuffer.
 * Returns the root compound with its name.
 */
export function parseNbt(data: ArrayBuffer): NbtRoot {
    // Decompress gzip
    const decompressed = pako.inflate(new Uint8Array(data));
    const reader = new NbtReader(decompressed.buffer);

    // Root must be a compound tag
    const rootType = reader.readUByte();
    if (rootType !== TAG.COMPOUND) {
        throw new Error(`Expected root compound tag, got type ${rootType}`);
    }
    const rootName = reader.readString();
    const rootValue = reader.readTag(TAG.COMPOUND);

    return { name: rootName, value: rootValue };
}
