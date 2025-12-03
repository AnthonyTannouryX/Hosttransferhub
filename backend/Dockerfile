# Use official PHP image with Apache
FROM php:8.0-apache

# Install necessary PHP extensions (e.g., mysqli, pdo, etc.)
RUN docker-php-ext-install mysqli pdo pdo_mysql

# Enable Apache mod_rewrite for Laravel or other PHP frameworks
RUN a2enmod rewrite

# Set the DocumentRoot to the public folder for Laravel (or PHP app)
ENV APACHE_DOCUMENT_ROOT /var/www/html/public

# Install Composer (PHP package manager)
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

# Copy the PHP project to the Apache web directory
COPY . /var/www/html/

# Set the working directory to /var/www/html
WORKDIR /var/www/html

# Set the owner and permissions for the Laravel directory
RUN chown -R www-data:www-data /var/www/html && \
    chmod -R 755 /var/www/html

# Expose the port on which Apache will run (default: 80)
EXPOSE 80

# Start Apache in the foreground
CMD ["apache2-foreground"]
