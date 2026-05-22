from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('wallets', '0001_initial'),
    ]

    operations = [
        migrations.AddField(
            model_name='wallet',
            name='currency',
            field=models.CharField(
                choices=[
                    ('USD', 'US Dollar (USD)'),
                    ('EUR', 'Euro (EUR)'),
                    ('GBP', 'British Pound (GBP)'),
                    ('KES', 'Kenyan Shilling (KES)'),
                    ('NGN', 'Nigerian Naira (NGN)'),
                    ('TZS', 'Tanzanian Shilling (TZS)'),
                ],
                default='USD',
                max_length=3,
            ),
        ),
    ]
