# import os
# import sqlite3
# from flask import Flask, request, jsonify, render_template
# from flask_cors import CORS

# app = Flask(__name__, static_folder='static', template_folder='templates')
# CORS(app)

# # Путь к базе данных в корне проекта
# BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# DATABASE = os.path.join(BASE_DIR, 'studio.db')

# def init_db():
#     conn = sqlite3.connect(DATABASE)
#     conn.execute('''
#         CREATE TABLE IF NOT EXISTS products (
#             id INTEGER PRIMARY KEY AUTOINCREMENT,
#             name TEXT NOT NULL,
#             price TEXT NOT NULL,
#             cat TEXT NOT NULL,
#             img TEXT NOT NULL,
#             desc TEXT NOT NULL
#         )
#     ''')
#     conn.commit()
#     conn.close()

# @app.route('/')
# def index():
#     return render_template('index.html')

# @app.route('/api/products', methods=['GET'])
# def get_products():
#     conn = sqlite3.connect(DATABASE)
#     conn.row_factory = sqlite3.Row
#     products = conn.execute('SELECT * FROM products').fetchall()
#     conn.close()
#     return jsonify([dict(p) for p in products])

# @app.route('/api/products', methods=['POST'])
# def add_product():
#     data = request.json
#     conn = sqlite3.connect(DATABASE)
#     conn.execute('INSERT INTO products (name, price, cat, img, desc) VALUES (?, ?, ?, ?, ?)',
#                  (data['name'], data['price'], data['cat'], data['img'], data['desc']))
#     conn.commit()
#     conn.close()
#     return jsonify({'status': 'ok'}), 201

# @app.route('/api/products/<int:id>', methods=['DELETE'])
# def delete_product(id):
#     conn = sqlite3.connect(DATABASE)
#     conn.execute('DELETE FROM products WHERE id = ?', (id,))
#     conn.commit()
#     conn.close()
#     return jsonify({'status': 'deleted'})

# if __name__ == '__main__':
#     init_db()
#     app.run(debug=True)