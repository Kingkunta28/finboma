from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('wallets', '0002_wallet_currency'),
    ]

    operations = [
        migrations.AddIndex(
            model_name='wallet',
            index=models.Index(fields=['owner', 'created_at'], name='wallets_wal_owner_i_33be57_idx'),
        ),
        migrations.AddIndex(
            model_name='wallet',
            index=models.Index(fields=['owner', 'currency'], name='wallets_wal_owner_i_87ca2d_idx'),
        ),
        migrations.AddIndex(
            model_name='subaccount',
            index=models.Index(fields=['wallet', 'created_at'], name='wallets_sub_wallet__cc50f0_idx'),
        ),
    ]