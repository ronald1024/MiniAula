module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('cursos', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      titulo: { type: Sequelize.STRING(150), allowNull: false },
      descripcion: { type: Sequelize.TEXT, allowNull: false },
      categoria: { type: Sequelize.STRING(50), allowNull: false },
      nivel: { type: Sequelize.ENUM('basico', 'intermedio', 'avanzado'), allowNull: false },
      estado: {
        type: Sequelize.ENUM('borrador', 'publicado', 'archivado'),
        allowNull: false,
        defaultValue: 'borrador',
      },
      portadaUrl: { type: Sequelize.STRING(500), allowNull: true },
      instructorId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'usuarios', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      creadoEn: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      actualizadoEn: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });
    await queryInterface.addIndex('cursos', ['estado', 'creadoEn']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('cursos');
  },
};
