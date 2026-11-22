module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('lecciones', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      cursoId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'cursos', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      titulo: { type: Sequelize.STRING(150), allowNull: false },
      tipo: { type: Sequelize.ENUM('contenido', 'cuestionario'), allowNull: false },
      contenido: { type: Sequelize.TEXT, allowNull: true },
      videoUrl: { type: Sequelize.STRING(500), allowNull: true },
      orden: { type: Sequelize.INTEGER, allowNull: false },
      notaMinima: { type: Sequelize.INTEGER, allowNull: true },
      creadoEn: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      actualizadoEn: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });
    await queryInterface.addIndex('lecciones', ['cursoId', 'orden']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('lecciones');
  },
};
