import { ALL_BLOCKS } from '../../textures/atlas';

export default function BlockPalette() {
    const categories = [...new Set(ALL_BLOCKS.map((b) => b.category))];

    return (
        <div className="block-palette">
            {categories.map((cat) => (
                <div key={cat} className="palette-category">
                    <h4>{cat}</h4>
                    <div className="palette-grid">
                        {ALL_BLOCKS.filter((b) => b.category === cat).map((block) => (
                            <div
                                key={block.id}
                                className="palette-block"
                                title={block.name}
                                style={{ backgroundColor: block.color }}
                            >
                                <span className="palette-label">{block.name.split(' ').pop()}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
