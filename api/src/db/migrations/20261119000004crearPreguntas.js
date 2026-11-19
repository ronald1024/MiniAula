module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('preguntas', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      leccionId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'lecciones', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      enunciado: { type: Sequelize.STRING(500), allowNull: false },
      opciones: { type: Sequelize.JSON, allowNull: false },
      indiceCorrecto: { type: Sequelize.INTEGER, allowNull: false },
      creadoEn: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      actualizadoEn: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('preguntas');
  },
};
