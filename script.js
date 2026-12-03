  document.addEventListener('DOMContentLoaded', () => {
      const adminsList = document.getElementById('admins-list');
      const rulesList = document.getElementById('rules-list');
      const joinForm = document.getElementById('join-form');
      const formMessage = document.getElementById('form-message');

      // Mock data (normally this would come from a database fetch)
      const admins = [
          { name: 'Алёша', link: 'https://t.me/rikyla777', duties: 'Всё что касается флуда' },
          { name: 'Одетта', link: 'https://t.me/hakovka', duties: 'Всё что касается флуда' },
          { name: 'Мика', link: 'https://t.me/qwil11t', duties: 'Слежка за чатом, вливать нью в коллектив, выдавать наказания, поддерживать активность в чате' },
          { name: 'Мавуика', link: 'https://t.me/VelikayMavuika', duties: 'Слежка за чатом, вливать нью в коллектив, выдавать наказания, поддерживать активность в чате' },
          { name: 'Панталоне', link: 'https://t.me/Polinallyt', duties: 'Вливать нью в коллектив, поддерживать актив в чате, сообщать владельцу или старшему администратору о возможных нарушениях, по возможности слежка за чатом' },
          { name: 'Мона', link: 'https://t.me/m_eo02', duties: 'Вливать нью в коллектив, поддерживать актив в чате, сообщать владельцу или старшему администратору о возможных нарушениях, по возможности слежка за чатом' }
      ];

      const rules = [
          { number: '1.1', title: 'РАЗГЛАШЕНИЕ ЛИЧНЫХ ДАННЫХ', description: `Размещение номеров телефонов, домашнего или рабочего адреса, адресов электронной почты, ссылок на личные аккаунты в социальных сетях (если они не были скинуты самим участником), паспортных данных и т.д
ЗАПРЕЩЕНО. В случае нарушения — варн.` },
          { number: '1.2', title: 'ЗАПРЕТ НА МАТЕРИАЛЫ 18+ И ШОКИРУЮЩИЙ КОНТЕНТ', description: `В чате строго запрещено распространение любых видов материалов, ссылок, бурных обсуждений и шуток содержащих порнографию, педофилию и любой другой откровенно сексуальный контент.
Изображения или описания чрезмерного насилия, жестокости, расчленения и т.д. Контент, пропагандирующий или демонстрирующий суицид, селфхарм или призывающий к ним. Это включает в себя текст, изображения, видео, ссылки и любые другие формы медиа. В случае нарушения — варн.` },
          { number: '1.3', title: 'ПОЛИТИКА', description: 'Запрещены прямые оскорбления политиков, намеренное разжигание конфликтов, провокационные политические высказывания. В случае нарушения — варн.' },
          { number: '2.1', title: 'ЗАПРЕТ НА ДИСКРИМИНАЦИЮ И ОСКОРБЛЕНИЯ', description: `В нашем флуде категорически запрещены любые формы оскорблений, унижений и дискриминации. Высказывания или действия, направленные на унижение человека по признакам расы, национальности, пола,
возраста, сексуальной ориентации и тд. запрещены. Унижение человека из за ограниченных способностей/спектра запрещено. Принижения за возраст и убеждения «младше — глупее и тд» запрещены. В случае нарушения — варн.` },
          { number: '2.2', title: 'НЕЙТРАЛЬНЫЕ ВЫСКАЗЫВАНИЯ', description: 'В проекте можно делиться своим опытом и переживаниями о ситуации в вашей стране без негативного подтекста. Так же разрешены нейтральные шутки без цели спровоцировать или оскорбить кого либо.' },
          { number: '3.1', title: 'СПАМ', description: 'Отправка трёх и более одинаковых стикеров, GIF или текстовых сообщений подряд запрещена. Это касается быстрого повтора одного и того же контента. Сюда же относится спам командами. В случае нарушения — варн.' },
          { number: '3.2', title: 'ВХОД ГРУППАМИ', description: 'Часто во флуды заходят компании или друзья. Мы НЕ запрещаем этого, но не стоит приводить во флуд всех своих друзей. В случае нарушения — варн' },
          { number: '3.3', title: 'РЕКЛАМА', description: 'Реклама в нашем чате - ЗАПРЕЩЕНА. В любом виде посторонняя реклама запрещена. если в обсуждении упоминается что-либо - не в счет. В случае нарушения — варн' },
          { number: '4.1', title: 'УВАЖЕНИЕ К АДМИНИСТРАЦИИ', description: `Уважайте администрацию, а также их решения. Мы хотим сделать флуд комфортнее. Если у вас есть вопросы или претензии к вынесенному решению — обратитесь в лс к администрации, а не разводите конфликт в
флуде.` },
          { number: '4.2', title: 'СМЕНА РОЛИ', description: 'По смене роли обращайтесь к владельцам. Роль можно менять только раз в 2 недели и так же роль можно менять только 3 раза больше нельзя' },
          { number: '4.3', title: 'ВЫХОД ИЗ ФЛУДА', description: 'Если вы выходите из флуда, просим написать роль и отметить владельца, что бы мы не морались с поиском вашей роли.' }
      ];

      // Render Admins
      adminsList.innerHTML = '<div class="card-grid">';
      admins.forEach(admin => {
          adminsList.innerHTML += `
              <div class="card">
                  <h3>${admin.name}</h3>
                  <p>Обязанности: ${admin.duties}</p>
                  <a href="${admin.link}" target="_blank">Перейти в ЛС</a>
              </div>
          `;
      });
      adminsList.innerHTML += '</div>';

      // Render Rules
      rulesList.innerHTML = '';
      rules.forEach(rule => {
          rulesList.innerHTML += `
              <div class="rule-item">
                  <span class="rule-number">${rule.number}</span>
                  <span class="rule-title">${rule.title}</span>
                  <p class="rule-description">${rule.description}</p>
              </div>
          `;
      });

      // Handle Form Submission
      joinForm.addEventListener('submit', async (e) => {
          e.preventDefault();

          const formData = {
              name: document.getElementById('name').value,
              telegram: document.getElementById('telegram').value,
              reason: document.getElementById('reason').value
          };

          // Show loading state
          formMessage.style.display = 'block';
          formMessage.textContent = 'Отправка...';
          formMessage.className = 'form-message-loading';

          try {
              const scriptUrl = "https://script.google.com/macros/s/AKfycbymTU5nya_PnuSqF_aeo36D4AvbGmf6U7eVUGzzJCaqc2ANkkKyuHi4ELxD6WVMOHz_zg/exec";

              // Используем fetch для отправки данных
              await fetch(scriptUrl, {
                  method: 'POST',
                  mode: 'no-cors', // Важно для Google Apps Script, чтобы избежать проблем с CORS
                  headers: {
                      'Content-Type': 'application/json'
                  },
                  body: JSON.stringify(formData)
              });

              // Если дошли до сюда, значит запрос был успешно инициирован
              formMessage.textContent = 'Анкета успешно отправлена! Администрация рассмотрит её в ближайшее время.';
              formMessage.className = 'form-message-success';

              joinForm.reset();
          } catch (error) {
              console.error('Error:', error);
              formMessage.textContent = 'Произошла ошибка при отправке. Попробуйте еще раз.';
              formMessage.className = 'form-message-error';
          }
      });
  });